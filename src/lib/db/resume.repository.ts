
import { createClient } from "../supabase/server";

export async function saveResumeAnalysis(
  userId: string,
  resumeText: string,
  score: number,
  review: Record<string, unknown>,
  companyMatches: Array<{
    name: string;
    domain: string;
    matchPercentage: number;
    suitableRoles: string[];
    reason: string;
    missingSkills: string[];
  }>,
) {
  const supabase = createClient();

  const { data: analysis, error: analysisError } = await supabase
    .from("resume_analyses")
    .insert({
      user_id: userId,
      resume_text: resumeText,
      score,
      review,
    })
    .select("id")
    .single();

  if (analysisError) {
    throw new Error(`Failed to save resume analysis: ${analysisError.message}`);
  }

  if (companyMatches.length > 0) {
    const { error: matchesError } = await supabase
      .from("company_matches")
      .insert(
        companyMatches.map((company) => ({
          analysis_id: analysis.id,
          company_name: company.name,
          match_percentage: company.matchPercentage,
          details: {
            domain: company.domain,
            suitableRoles: company.suitableRoles,
            reason: company.reason,
            missingSkills: company.missingSkills,
          },
        })),
      );

    if (matchesError) {
      throw new Error(`Failed to save company matches: ${matchesError.message}`);
    }
  }

  return { id: analysis.id };
}

export async function saveImprovedResume(
  userId: string,
  resumeContent: string,
) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("improved_resumes")
    .insert({
      user_id: userId,
      resume_content: resumeContent,
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(`Failed to save improved resume: ${error.message}`);
  }

  return { id: data.id };
}
