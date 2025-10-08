"use client";
import React, { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { UserType } from '@/interfaces/user';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
    users: UserType[];
    selectedUser: UserType | null;
    followedUserId: string | null;
    onUserClick: (userId: string) => void;
}

const createCustomIcon = (isSelected: boolean, isFollowed: boolean) => {
    const color = isFollowed ? '#ef4444' : isSelected ? '#3b82f6' : '#10b981';
    const size = isFollowed || isSelected ? 32 : 24;
    
    return L.divIcon({
        className: 'custom-marker',
        html: `
            <div style="
                width: ${size}px;
                height: ${size}px;
                background-color: ${color};
                border: 3px solid white;
                border-radius: 50%;
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                cursor: pointer;
                transition: all 0.2s ease;
            "></div>
        `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
    });
};

const MapController = ({ followedUser }: { followedUser: UserType | null }) => {
    const map = useMap();
    const prevPosition = useRef<[number, number] | null>(null);

    useEffect(() => {
        if (followedUser) {
            const newPosition: [number, number] = [followedUser.latitude, followedUser.longitude];
            
            if (!prevPosition.current || 
                prevPosition.current[0] !== newPosition[0] || 
                prevPosition.current[1] !== newPosition[1]) {
                map.setView(newPosition, map.getZoom(), { animate: true, duration: 0.5 });
                prevPosition.current = newPosition;
            }
        }
    }, [followedUser, map]);

    return null;
};

export const MapView = ({ users, selectedUser, followedUserId, onUserClick }: MapViewProps) => {
    const followedUser = useMemo(() => {
        return users.find(u => u.id === followedUserId) || null;
    }, [users, followedUserId]);

    const markers = useMemo(() => {
        return users.map(user => {
            const isSelected = selectedUser?.id === user.id;
            const isFollowed = followedUserId === user.id;
            const icon = createCustomIcon(isSelected, isFollowed);

            return (
                <Marker
                    key={user.id}
                    position={[user.latitude, user.longitude]}
                    icon={icon}
                    eventHandlers={{
                        click: () => onUserClick(user.id),
                    }}
                >
                    <Popup>
                        <div className="text-sm">
                            <p className="font-bold">{user.name}</p>
                            <p className="text-gray-600">{user.id}</p>
                        </div>
                    </Popup>
                </Marker>
            );
        });
    }, [users, selectedUser, followedUserId, onUserClick]);

    return (
        <MapContainer
            center={[-6.2088, 106.8456]}
            zoom={13}
            style={{ height: '100vh', width: '100vw' }}
            zoomControl={true}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {markers}
            <MapController followedUser={followedUser} />
        </MapContainer>
    );
};

