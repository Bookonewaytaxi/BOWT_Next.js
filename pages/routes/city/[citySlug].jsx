import { supabase } from '@/lib/customSupabaseClient';

export default function LegacyCityRedirect() {
  return null;
}

export async function getStaticPaths() {
  return { paths: [], fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const citySlug = String(params?.citySlug || '').trim().toLowerCase();
  if (!citySlug) return { notFound: true, revalidate: 300 };

  // Only redirect legacy city URLs when a real active city profile exists.
  // Unknown legacy slugs remain 404 instead of creating redirect chains.
  const { data: profile, error } = await supabase
    .from('city_profiles')
    .select('slug')
    .eq('slug', citySlug)
    .eq('is_active', true)
    .maybeSingle();

  if (error) {
    console.error('[LegacyCityRedirect] City profile lookup failed:', error);
    throw error;
  }

  if (!profile?.slug) return { notFound: true, revalidate: 3600 };

  return {
    redirect: {
      destination: `/routes/${encodeURIComponent(profile.slug)}-taxi-service`,
      permanent: true,
    },
  };
}
