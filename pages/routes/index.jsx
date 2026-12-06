import RoutesLandingPage from '@/screens/RoutesLandingPage';

// This route has nested /routes/[slug] and /routes/city/[citySlug] pages.
// Keep the landing page server-rendered to avoid static file/directory clashes.
export async function getServerSideProps() {
  return { props: {} };
}

export default function Page() {
  return <RoutesLandingPage />;
}
