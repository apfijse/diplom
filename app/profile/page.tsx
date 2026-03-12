import Footer from "@/components/general/Footer";
import Header from "@/components/general/Header";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import ProfileNavigation from "@/components/profile/ProfileNavigation";
import ProfileForm from "@/components/profile/ProfileForm";
import { Profile } from "@/lib/interfaces";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const params = await searchParams;
  const activeTab = params.tab || "profile";

  if (!user) {
    redirect("/Login");
  }

 
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single() as { data: Profile | null; error: any };

  if (error || !profile) {
    return <div>Профиль не найден или произошла ошибка</div>;
  }

  return (
    <div>
      <Header />
      <div className="min-h-screen  py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/4">
              <ProfileNavigation activeTab={activeTab} />
            </div>

            <div className="lg:w-3/4  shadow-sm p-6 md:p-8">
              {activeTab === "profile" && (
                <ProfileForm 
                  profile={profile} 
                  userEmail={user.email || ""} 
                  type="profile"
                />
              )}

              {activeTab === "address" && (
                <ProfileForm 
                  profile={profile} 
                  userEmail={user.email || ""} 
                  type="address"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}