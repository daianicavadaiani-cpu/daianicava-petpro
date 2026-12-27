// Consulta o banco uma vez por dia: no plano gratuito, o Supabase pausa projetos sem uso.
export default async () => {
  const r = await fetch("https://htbmrydboujrittxnukz.supabase.co/rest/v1/rpc/app_vitrine", {
    method: "POST", body: "{}",
    headers: { apikey: "sb_publishable_sW1FYz13BwRf-SxWzJ-mLA_a53JbgnB", "Content-Type": "application/json" },
  });
  console.log("banco:", r.status);
};
export const config = { schedule: "0 9 * * *" };
