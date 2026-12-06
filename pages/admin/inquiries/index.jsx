import ProtectedRoute from '@/components/auth/ProtectedRoute';
import AdminInquiriesPage from '@/screens/admin/AdminInquiriesPage';

// This section has nested /admin/inquiries/[id] pages. Render its index
// server-side to avoid a static file/directory collision in Amplify.
export async function getServerSideProps() {
  return { props: {} };
}

export default function Page() {
  return (
    <ProtectedRoute>
      <AdminInquiriesPage />
    </ProtectedRoute>
  );
}
