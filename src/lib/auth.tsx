import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { z } from "zod";
import { AuthContext, type AuthState } from "./auth-context";
import { getSupabase } from "@/lib/supabase/client";

const rolesSchema = z.array(
  z.object({ role: z.enum(["admin", "superadmin", "editor", "chef", "columnist", "teacher"]) }),
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    roles: [],
    loading: true,
    error: "",
  });
  useEffect(() => {
    let active = true;
    let generation = 0;
    const client = getSupabase();
    async function refresh() {
      const current = ++generation;
      try {
        const { data, error } = await client.auth.getUser();
        if (!active || current !== generation) return;
        if (error || !data.user) {
          setState({ user: null, roles: [], loading: false, error: "" });
          return;
        }
        const roles = await client.from("user_roles").select("role").eq("user_id", data.user.id);
        if (!active || current !== generation) return;
        setState({
          user: data.user,
          roles: roles.error ? [] : rolesSchema.parse(roles.data).map((r) => r.role),
          loading: false,
          error: roles.error
            ? "Não foi possível consultar suas permissões. Tente recarregar a página."
            : "",
        });
      } catch {
        if (active && current === generation)
          setState({
            user: null,
            roles: [],
            loading: false,
            error: "Não foi possível verificar sua sessão. Tente novamente.",
          });
      }
    }
    void refresh();
    // Do not await Supabase calls inside onAuthStateChange: run after its lock is released.
    const { data } = client.auth.onAuthStateChange(() => {
      setTimeout(() => {
        if (active) void refresh();
      }, 0);
    });
    return () => {
      active = false;
      generation++;
      data.subscription.unsubscribe();
    };
  }, []);
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}
