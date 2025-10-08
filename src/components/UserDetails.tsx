"use client";
import React from 'react';
import { UserType } from '@/interfaces/user';

interface UserDetailsProps {
    user: UserType | null;
    onClose: () => void;
    onFollow: (userId: string | null) => void;
    isFollowing: boolean;
}

export const UserDetails = ({ user, onClose, onFollow, isFollowing }: UserDetailsProps) => {
    if (!user) return null;

    return (
        <div className="absolute top-4 right-4 z-[1000] bg-white rounded-lg shadow-lg p-4 w-80">
            <div className="flex flex-col gap-3">
                <div className="flex justify-between items-start">
                    <h2 className="text-lg font-bold text-gray-800">User Details</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-xl font-bold"
                    >
                        ×
                    </button>
                </div>
                
                <div className="flex flex-col gap-2">
                    <div>
                        <span className="text-sm font-semibold text-gray-600">ID:</span>
                        <p className="text-gray-800">{user.id}</p>
                    </div>
                    
                    <div>
                        <span className="text-sm font-semibold text-gray-600">Name:</span>
                        <p className="text-gray-800">{user.name}</p>
                    </div>
                    
                    <div>
                        <span className="text-sm font-semibold text-gray-600">Latitude:</span>
                        <p className="text-gray-800">{user.latitude.toFixed(6)}</p>
                    </div>
                    
                    <div>
                        <span className="text-sm font-semibold text-gray-600">Longitude:</span>
                        <p className="text-gray-800">{user.longitude.toFixed(6)}</p>
                    </div>
                    
                    <div>
                        <span className="text-sm font-semibold text-gray-600">Speed:</span>
                        <p className="text-gray-800">{(user.speed * 1000).toFixed(4)} units/s</p>
                    </div>
                </div>

                <button
                    onClick={() => onFollow(isFollowing ? null : user.id)}
                    className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                        isFollowing
                            ? 'bg-red-500 hover:bg-red-600 text-white'
                            : 'bg-blue-500 hover:bg-blue-600 text-white'
                    }`}
                >
                    {isFollowing ? 'Unfollow' : 'Follow User'}
                </button>
            </div>
        </div>
    );
};

