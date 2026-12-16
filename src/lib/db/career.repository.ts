
import { createClient } from "../supabase/server";

export async function saveCareerGuidance(
  userId: string,
  careerData: Record<string, unknown>,
) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("career_guidance")
    .insert({
      user_id: userId,
      career_data: careerData,
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(`Failed to save career guidance: ${error.message}`);
  }

  return { id: data.id };
}
