import { useState, useEffect, useCallback } from "react";
import { UserType } from "@/interfaces/user";
import { generateUsers, updateUserLocation } from "./userSimulator";

const UserHooks = () => {
    const [users, setUsers] = useState<UserType[]>([]);
    const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
    const [followedUserId, setFollowedUserId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);

    const initializeUsers = useCallback(() => {
        setLoading(true);
        const initialUsers = generateUsers(100);
        setUsers(initialUsers);
        setLoading(false);
    }, []);

    const updateUsers = useCallback(() => {
        setUsers(prevUsers => 
            prevUsers.map(user => updateUserLocation(user))
        );
    }, []);

    const selectUser = useCallback((userId: string) => {
        const user = users.find(u => u.id === userId);
        setSelectedUser(user || null);
    }, [users]);

    const clearSelectedUser = useCallback(() => {
        setSelectedUser(null);
    }, []);

    const followUser = useCallback((userId: string | null) => {
        setFollowedUserId(userId);
        if (userId) {
            selectUser(userId);
        }
    }, [selectUser]);

    const filterUsers = useCallback(() => {
        if (!searchQuery) return users;
        
        return users.filter(user => 
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.id.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [users, searchQuery]);

    const getFollowedUser = useCallback(() => {
        if (!followedUserId) return null;
        return users.find(u => u.id === followedUserId) || null;
    }, [followedUserId, users]);

    useEffect(() => {
        initializeUsers();
    }, [initializeUsers]);

    useEffect(() => {
        const interval = setInterval(() => {
            updateUsers();
        }, 1000);

        return () => clearInterval(interval);
    }, [updateUsers]);

    useEffect(() => {
        if (selectedUser) {
            const updatedUser = users.find(u => u.id === selectedUser.id);
            if (updatedUser) {
                setSelectedUser(updatedUser);
            }
        }
    }, [users, selectedUser]);

    return {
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
        getFollowedUser,
    };
};

export default UserHooks;

