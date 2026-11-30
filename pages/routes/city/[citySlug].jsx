import { supabase } from '@/lib/customSupabaseClient';
import { slugify } from '@/lib/utils';

const PAGE_SIZE = 1000;

export default function LegacyCityRedirect() {
  return null;
}

export async function getStaticPaths() {
  return { paths: [], fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const citySlug = String(params?.citySlug || '').trim().toLowerCase();
  if (!citySlug) return { notFound: true, revalidate: 300 };

  // Prefer the managed city profile's canonical slug.
  const { data: profile, error: profileError } = await supabase
    .from('city_profiles')
    .select('slug')
    .eq('slug', citySlug)
    .eq('is_active', true)
    .maybeSingle();

  if (profileError) {
    console.error('[LegacyCityRedirect] City profile lookup failed:', profileError);
    throw profileError;
  }

  let canonicalSlug = profile?.slug || null;

  // Some legacy city pages pre-date city_profiles. Resolve those only when
  // the city is present in an active route, rather than redirecting blindly.
  if (!canonicalSlug) {
    for (let offset = 0; offset < 20000 && !canonicalSlug; offset += PAGE_SIZE) {
      const { data: rows, error } = await supabase
        .from('routes')
        .select('from_city,to_city')
        .eq('is_active', true)
        .range(offset, offset + PAGE_SIZE - 1);

      if (error) {
        console.error('[LegacyCityRedirect] Route city lookup failed:', error);
        throw error;
      }

      const cityName = (rows || [])
        .flatMap((row) => [row.from_city, row.to_city])
        .find((name) => name && slugify(name) === citySlug);

      if (cityName) canonicalSlug = slugify(cityName);
      if (!rows || rows.length < PAGE_SIZE) break;
    }
  }

  if (!canonicalSlug) return { notFound: true, revalidate: 3600 };

  return {
    redirect: {
      destination: `/routes/${encodeURIComponent(canonicalSlug)}-taxi-service`,
      permanent: true,
    },
  };
}
