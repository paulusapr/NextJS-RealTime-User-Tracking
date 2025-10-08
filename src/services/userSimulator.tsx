import { UserType } from "@/interfaces/user";

const JAKARTA_CENTER = {
    lat: -6.2088,
    lng: 106.8456,
};

const RADIUS = 0.1;

const generateRandomLocation = () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * RADIUS;
    
    return {
        lat: JAKARTA_CENTER.lat + (distance * Math.cos(angle)),
        lng: JAKARTA_CENTER.lng + (distance * Math.sin(angle)),
    };
};

const generateUsers = (count: number): UserType[] => {
    const users: UserType[] = [];
    
    for (let i = 0; i < count; i++) {
        const location = generateRandomLocation();
        users.push({
            id: `user-${i + 1}`,
            name: `User ${i + 1}`,
            latitude: location.lat,
            longitude: location.lng,
            speed: Math.random() * 0.0001 + 0.00005,
            direction: Math.random() * Math.PI * 2,
        });
    }
    
    return users;
};

const updateUserLocation = (user: UserType): UserType => {
    const directionChange = (Math.random() - 0.5) * 0.3;
    const newDirection = user.direction + directionChange;
    
    const latChange = Math.cos(newDirection) * user.speed;
    const lngChange = Math.sin(newDirection) * user.speed;
    
    let newLat = user.latitude + latChange;
    let newLng = user.longitude + lngChange;
    
    const distanceFromCenter = Math.sqrt(
        Math.pow(newLat - JAKARTA_CENTER.lat, 2) + 
        Math.pow(newLng - JAKARTA_CENTER.lng, 2)
    );
    
    if (distanceFromCenter > RADIUS) {
        const angleToCenter = Math.atan2(
            JAKARTA_CENTER.lng - newLng,
            JAKARTA_CENTER.lat - newLat
        );
        return {
            ...user,
            direction: angleToCenter,
        };
    }
    
    return {
        ...user,
        latitude: newLat,
        longitude: newLng,
        direction: newDirection,
    };
};

export { generateUsers, updateUserLocation };

