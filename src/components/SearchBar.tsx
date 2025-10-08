"use client";
import React from 'react';

interface SearchBarProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    totalUsers: number;
    filteredUsers: number;
}

export const SearchBar = ({ searchQuery, onSearchChange, totalUsers, filteredUsers }: SearchBarProps) => {
    return (
        <div className="absolute top-4 left-4 z-[1000] bg-white rounded-lg shadow-lg p-4 w-80">
            <div className="flex flex-col gap-3">
                <h2 className="text-lg font-bold text-gray-800">User Tracking</h2>
                <input
                    type="text"
                    placeholder="Search by name or ID..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="flex justify-between text-sm text-gray-600">
                    <span>Showing: {filteredUsers}</span>
                    <span>Total: {totalUsers}</span>
                </div>
            </div>
        </div>
    );
};

