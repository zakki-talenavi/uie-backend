import { Context } from "hono";
import { supabase } from "../../../../shared/supabaseClient";

export const authRepository = {
  async saveToken(
    c: Context,
    userId: string,
    token: string,
    deviceInfo?: string,
    expiresAt?: Date
  ) {
    // Hapus token expired dulu
    await supabase
      .from("user_tokens")
      .delete()
      .lt("expires_at", new Date().toISOString());

    // Ambil IP address
    const ipAddress =
      c.req.header("x-forwarded-for") || c.req.header("x-real-ip") || "";

    const { data, error } = await supabase.from("user_tokens").insert({
      user_id: userId,
      token,
      device_info: deviceInfo || c.req.header("User-Agent") || "",
      ip_address: ipAddress,
      expires_at: expiresAt || new Date(Date.now() + 1000 * 60 * 60 * 24), // default 1 hari
    });

    if (error) throw error;
    return data;
  },
  async findToken(token: string) {
    const { data, error } = await supabase
      .from("user_tokens")
      .select("*")
      .eq("token", token)
      .single();
    if (error) return null;
    return data;
  },

  async revokeToken(token: string) {
    const { data, error } = await supabase
      .from("user_tokens")
      .update({ revoked: true })
      .eq("token", token);

    if (error) throw error;
    return data;
  },

  async getUserRole(userId: string) {
    const { data, error } = await supabase
      .from("users")
      .select(
        `
        role_id,
        roles(
          name,
          role_permissions(
            permissions(name)
          )
        )
      `
      )
      .eq("id", userId)
      .single();

    if (error || !data) return null;

    // roles bisa array atau single object
    const roleObj = Array.isArray(data.roles) ? data.roles[0] : data.roles;

    // pastikan role_permissions adalah array
    const rolePermissions = Array.isArray(roleObj?.role_permissions)
      ? roleObj.role_permissions
      : [];

    // flatten permissions
    const permissions = rolePermissions.flatMap((rp: any) => {
      if (!rp.permissions) return [];
      return Array.isArray(rp.permissions)
        ? rp.permissions.map((p: any) => p.name)
        : [];
    });

    return {
      role: roleObj?.name || null,
      permissions,
    };
  },
};
