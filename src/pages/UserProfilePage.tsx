import { useGetMyUser, useUpdateMyUser } from "@/api/MyUserApi"
import Loading from "@/components/ui/loading";
import UserProfileForm from "@/forms/user-profile-form/UserProfileForm"



const UserProfilePage = () => {
  const {currentUser,isLoading:isGetLoading}=useGetMyUser();
  const {updateUser,isLoading:isUpdateLoading}=useUpdateMyUser();

  if(isGetLoading){
    return <span className="flex mt-[10%] justify-center items-center"><Loading/></span>;
  }
  if(!currentUser){
    return <span>Unable to load user profile</span>
  }

  return (
    <UserProfileForm currentUser={currentUser} onSave={updateUser} isLoading={isUpdateLoading} />
  )
}

export default UserProfilePage
