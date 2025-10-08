"use client";
import dynamic from 'next/dynamic';
import { Loader } from "@/components/Loader";
import { SearchBar } from "@/components/SearchBar";
import { UserDetails } from "@/components/UserDetails";
import UserHooks from "@/services/userHooks";

const MapView = dynamic(() => import('@/components/MapView').then(mod => ({ default: mod.MapView })), {
  ssr: false,
  loading: () => <Loader />,
});

export default function Home() {
  const {
    users,
    selectedUser,
    followedUserId,
    searchQuery,
    loading,
    selectUser,
    clearSelectedUser,
    followUser,
    setSearchQuery,
    filterUsers,
  } = UserHooks();

  const filteredUsers = filterUsers();

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <MapView
        users={filteredUsers}
        selectedUser={selectedUser}
        followedUserId={followedUserId}
        onUserClick={selectUser}
      />
      
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalUsers={users.length}
        filteredUsers={filteredUsers.length}
      />

      {selectedUser && (
        <UserDetails
          user={selectedUser}
          onClose={clearSelectedUser}
          onFollow={followUser}
          isFollowing={followedUserId === selectedUser.id}
        />
      )}
    </div>
  );
}
