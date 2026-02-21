import { DisasterType } from "@/lib/types";

export interface Shelter {
    name: string;
    type: "school" | "community" | "government" | "hospital" | "religious" | "military";
    capacity: number;
    distance: string;
    lat: number;
    lng: number;
    facilities: string[];
    contact: string;
}

export interface RescueSuggestion {
    priority: "immediate" | "high" | "medium" | "advisory";
    title: string;
    description: string;
    icon: string;
}

export interface DisasterGuidance {
    shelterTypes: string[];
    evacuationTip: string;
    rescueSuggestions: RescueSuggestion[];
    emergencyKit: string[];
    doList: string[];
    dontList: string[];
}

const guidanceData: Record<DisasterType, DisasterGuidance> = {
    Flood: {
        shelterTypes: ["Elevated buildings", "Multi-story schools", "Community halls on high ground"],
        evacuationTip: "Move to higher ground immediately. Avoid walking through flowing water — 6 inches can knock you down.",
        rescueSuggestions: [
            {
                priority: "immediate",
                title: "Evacuate to Higher Ground",
                description: "Move to upper floors or elevated shelters. Do not attempt to cross flooded roads or bridges.",
                icon: "🏔️"
            },
            {
                priority: "high",
                title: "Contact NDRF Helpline",
                description: "National Disaster Response Force — Call 011-24363260 or 9711077372 for flood rescue operations.",
                icon: "📞"
            },
            {
                priority: "high",
                title: "Signal for Rescue",
                description: "Use bright cloth, flashlights, or mirrors to signal rescue helicopters. Stay on rooftops if surrounded by water.",
                icon: "🚁"
            },
            {
                priority: "medium",
                title: "Water Purification",
                description: "Boil water or use purification tablets. Floodwater contaminates drinking supplies. Avoid contact with floodwater.",
                icon: "💧"
            },
            {
                priority: "advisory",
                title: "Document Damage",
                description: "Photograph property damage for insurance claims once safe. Do not enter damaged buildings until inspected.",
                icon: "📸"
            }
        ],
        emergencyKit: ["Drinking water (3L per person)", "Waterproof bag", "First-aid kit", "Flashlight & batteries", "Charged phone & power bank", "Important documents in zip-lock", "Dry food & medicines"],
        doList: [
            "Move to higher ground immediately",
            "Turn off electricity at the main switch",
            "Listen to official weather updates",
            "Help elderly and disabled neighbors",
            "Keep emergency numbers accessible"
        ],
        dontList: [
            "Don't walk or drive through floodwater",
            "Don't touch electrical equipment when wet",
            "Don't drink floodwater",
            "Don't return home until authorities confirm safety",
            "Don't ignore evacuation orders"
        ]
    },

    Earthquake: {
        shelterTypes: ["Open grounds", "Earthquake-resistant structures", "Government relief camps"],
        evacuationTip: "DROP, COVER, HOLD ON. Stay away from windows, heavy furniture, and exterior walls.",
        rescueSuggestions: [
            {
                priority: "immediate",
                title: "Drop, Cover, Hold On",
                description: "Get under sturdy furniture. Cover head and neck. Hold on until shaking stops. Do NOT run outside during shaking.",
                icon: "🛡️"
            },
            {
                priority: "immediate",
                title: "Evacuate Damaged Buildings",
                description: "After shaking stops, exit carefully. Watch for fallen debris, broken glass, and damaged stairs. Use stairs, never elevators.",
                icon: "🚪"
            },
            {
                priority: "high",
                title: "Check for Injuries",
                description: "Provide first aid to injured. Do not move seriously injured unless in immediate danger. Call 112 for emergency.",
                icon: "🏥"
            },
            {
                priority: "high",
                title: "Beware of Aftershocks",
                description: "Aftershocks can occur for hours or days. Stay in open areas away from damaged structures. Have a go-bag ready.",
                icon: "⚠️"
            },
            {
                priority: "medium",
                title: "Check Utilities",
                description: "Turn off gas if you smell a leak. Check for electrical damage. Do not use matches or lighters until gas lines confirmed safe.",
                icon: "🔧"
            }
        ],
        emergencyKit: ["Hard-sole shoes", "Whistle to signal rescue", "Dust mask", "First-aid kit", "Flashlight", "Fire extinguisher", "Wrench to turn off gas"],
        doList: [
            "Stay calm — protect head and neck",
            "Move to open ground after shaking stops",
            "Check on neighbors, especially elderly",
            "Listen for official instructions",
            "Prepare for aftershocks"
        ],
        dontList: [
            "Don't run during shaking",
            "Don't stand near windows or heavy objects",
            "Don't use elevators",
            "Don't re-enter damaged buildings",
            "Don't spread unverified information"
        ]
    },

    Fire: {
        shelterTypes: ["Fire stations", "Community centers (upwind)", "Schools with open grounds", "Designated assembly points"],
        evacuationTip: "Stay low to avoid smoke inhalation. Cover nose with wet cloth. Feel doors before opening — hot means fire on the other side.",
        rescueSuggestions: [
            {
                priority: "immediate",
                title: "Call Fire Service — 101",
                description: "Call fire services immediately. Provide exact location, type of fire, and whether anyone is trapped.",
                icon: "🚒"
            },
            {
                priority: "immediate",
                title: "Evacuate Immediately",
                description: "Use stairs, not elevators. Stay low under smoke. Cover mouth with wet cloth. Close doors behind you to slow fire spread.",
                icon: "🏃"
            },
            {
                priority: "high",
                title: "Stop, Drop, and Roll",
                description: "If clothes catch fire: STOP moving, DROP to ground, ROLL to smother flames. Cover face with hands while rolling.",
                icon: "🔥"
            },
            {
                priority: "medium",
                title: "Assist Fire Crews",
                description: "Clear access routes for fire trucks. Point out water sources. Inform crews of anyone trapped or chemicals stored.",
                icon: "🧯"
            },
            {
                priority: "advisory",
                title: "Create Firebreaks",
                description: "For wildfires: clear vegetation around structures. Wet surrounding areas if water available. Close all windows and vents.",
                icon: "🌲"
            }
        ],
        emergencyKit: ["Fire extinguisher", "Wet towels", "Smoke mask / N95", "Flashlight", "First-aid kit", "Emergency blanket", "Whistle"],
        doList: [
            "Alert everyone in the building",
            "Stay low to avoid smoke inhalation",
            "Use designated fire exits",
            "Meet at assembly point and do headcount",
            "Cool burns with running water for 10 minutes"
        ],
        dontList: [
            "Don't use elevators",
            "Don't open hot doors",
            "Don't go back for belongings",
            "Don't use water on electrical or grease fires",
            "Don't hide in closets or under beds"
        ]
    },

    Cyclone: {
        shelterTypes: ["Cyclone shelters", "Reinforced concrete buildings", "Government disaster shelters", "Community bunkers"],
        evacuationTip: "Board up windows. Store water and food. Move to designated cyclone shelters before landfall. Stay indoors during the storm.",
        rescueSuggestions: [
            {
                priority: "immediate",
                title: "Move to Cyclone Shelter",
                description: "Evacuate to nearest cyclone shelter or reinforced concrete building. Avoid coastal areas, riverbanks, and low-lying zones.",
                icon: "🏢"
            },
            {
                priority: "high",
                title: "Secure Your Home",
                description: "Board windows. Secure loose objects outside (they become projectiles). Fill bathtubs and containers with drinking water.",
                icon: "🔨"
            },
            {
                priority: "high",
                title: "Monitor IMD Alerts",
                description: "India Meteorological Department provides cyclone tracking. Listen to All India Radio or Doordarshan for updates.",
                icon: "📡"
            },
            {
                priority: "medium",
                title: "After the Eye Passes",
                description: "The calm 'eye' is temporary — the other side of the storm follows. Stay sheltered until all-clear is officially announced.",
                icon: "🌀"
            },
            {
                priority: "advisory",
                title: "Post-Cyclone Safety",
                description: "Watch for downed power lines, flooding, and structural damage. Report damage to local authorities. Avoid standing water.",
                icon: "⚡"
            }
        ],
        emergencyKit: ["3-day water supply", "Non-perishable food", "Battery-powered radio", "Flashlights", "First-aid kit", "Important documents", "Cash and phone charger"],
        doList: [
            "Evacuate if in low-lying coastal area",
            "Store enough water for 3 days",
            "Keep emergency radio on",
            "Stay away from windows during storm",
            "Help neighbors evacuate, especially elderly"
        ],
        dontList: [
            "Don't ignore evacuation warnings",
            "Don't venture out during the cyclone",
            "Don't touch fallen power lines",
            "Don't spread rumors on social media",
            "Don't assume the calm eye means it's over"
        ]
    }
};

// Haversine distance in km between two lat/lng pairs
function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Master pool of shelters across India — distance field is computed dynamically
const allShelters: Omit<Shelter, "distance">[] = [
    // Delhi NCR
    { name: "District Collectorate Hall", type: "government", capacity: 500, lat: 28.6280, lng: 77.2180, facilities: ["Drinking water", "Medical aid", "Food"], contact: "1070" },
    { name: "NDRF Delhi HQ Camp", type: "military", capacity: 1200, lat: 28.6139, lng: 77.2090, facilities: ["Search & rescue", "Medical", "Tents", "Helicopter pad"], contact: "011-24363260" },
    { name: "Govt. Senior Secondary School — Lajpat Nagar", type: "school", capacity: 300, lat: 28.5670, lng: 77.2370, facilities: ["Sanitation", "Electricity", "First-aid"], contact: "Local SDM" },
    { name: "Gurudwara Bangla Sahib", type: "religious", capacity: 800, lat: 28.6264, lng: 77.2092, facilities: ["Langar (meals)", "Blankets", "Medical volunteers"], contact: "Available on-site" },
    // Mumbai
    { name: "BMC Disaster Shelter — Bandra", type: "government", capacity: 600, lat: 19.0596, lng: 72.8295, facilities: ["Reinforced structure", "Generator", "Food"], contact: "1916" },
    { name: "NDMA Cyclone Shelter — Colaba", type: "government", capacity: 1500, lat: 18.9067, lng: 72.8147, facilities: ["Reinforced concrete", "Generator", "Medical"], contact: "1070" },
    { name: "Holy Family Hospital — Bandra", type: "hospital", capacity: 400, lat: 19.0510, lng: 72.8370, facilities: ["ICU", "Pharmacy", "Blood bank", "Ambulance"], contact: "108" },
    { name: "Community Centre — Andheri", type: "community", capacity: 350, lat: 19.1197, lng: 72.8464, facilities: ["First-aid", "Water", "Blankets"], contact: "Local Ward Office" },
    // Chennai
    { name: "Corporation Relief Camp — T. Nagar", type: "government", capacity: 500, lat: 13.0418, lng: 80.2341, facilities: ["Drinking water", "Food", "Medical"], contact: "1913" },
    { name: "IIT Madras Open Ground", type: "school", capacity: 2000, lat: 12.9916, lng: 80.2336, facilities: ["Open area", "First-aid", "Sanitation"], contact: "044-22578000" },
    { name: "Kapaleeshwarar Temple Hall", type: "religious", capacity: 250, lat: 13.0339, lng: 80.2698, facilities: ["Meals", "Blankets", "Medical volunteers"], contact: "Available on-site" },
    // Kolkata
    { name: "Salt Lake Stadium Relief Camp", type: "government", capacity: 3000, lat: 22.5726, lng: 88.4063, facilities: ["Open ground", "Helicopter pad", "Medical", "Food"], contact: "1070" },
    { name: "Calcutta Medical College", type: "hospital", capacity: 800, lat: 22.5677, lng: 88.3639, facilities: ["ICU", "Burns unit", "Pharmacy", "Blood bank"], contact: "108" },
    { name: "Belur Math Community Hall", type: "religious", capacity: 400, lat: 22.6320, lng: 88.3490, facilities: ["Meals", "Blankets", "Medical volunteers", "Sanitation"], contact: "Available on-site" },
    // Bengaluru
    { name: "BBMP Relief Centre — Koramangala", type: "government", capacity: 600, lat: 12.9352, lng: 77.6245, facilities: ["Drinking water", "Food", "Medical aid"], contact: "1533" },
    { name: "National Military Ground — Ulsoor", type: "military", capacity: 1500, lat: 12.9833, lng: 77.6200, facilities: ["Tents", "Medical", "Food", "NDRF staging"], contact: "District Control Room" },
    // Hyderabad
    { name: "GHMC Shelter — Charminar", type: "government", capacity: 450, lat: 17.3616, lng: 78.4747, facilities: ["Drinking water", "Sanitation", "First-aid"], contact: "040-21111111" },
    { name: "Osmania General Hospital", type: "hospital", capacity: 900, lat: 17.3839, lng: 78.4883, facilities: ["ICU", "Burns unit", "Pharmacy", "Ambulance"], contact: "108" },
    // Jaipur
    { name: "SMS Stadium Relief Camp", type: "government", capacity: 2000, lat: 26.9124, lng: 75.7873, facilities: ["Open ground", "Food", "Water", "Medical"], contact: "1070" },
    { name: "District Hospital — Jaipur", type: "hospital", capacity: 600, lat: 26.9220, lng: 75.7780, facilities: ["ICU", "Pharmacy", "Blood bank", "Ambulance"], contact: "108" },
    // Lucknow
    { name: "Govt. Inter College — Lucknow", type: "school", capacity: 400, lat: 26.8467, lng: 80.9462, facilities: ["Sanitation", "Electricity", "First-aid", "Water"], contact: "Local SDM" },
    { name: "Aishbagh Eidgah Ground", type: "community", capacity: 5000, lat: 26.8500, lng: 80.9300, facilities: ["Open area", "NDRF staging", "Helicopter landing"], contact: "112" },
    // Guwahati (Northeast)
    { name: "IIT Guwahati Relief Camp", type: "school", capacity: 1000, lat: 26.1930, lng: 91.6913, facilities: ["Open ground", "Medical", "Food", "Sanitation"], contact: "District EOC" },
    { name: "Kamakhya Temple Hall", type: "religious", capacity: 300, lat: 26.1683, lng: 91.7052, facilities: ["Meals", "Blankets", "Medical volunteers"], contact: "Available on-site" },
    // Ahmedabad
    { name: "Sabarmati Riverfront Shelter", type: "government", capacity: 800, lat: 23.0395, lng: 72.5800, facilities: ["Open area", "Drinking water", "First-aid"], contact: "079-25391811" },
    // Bhubaneswar (Cyclone belt)
    { name: "Kalinga Stadium Cyclone Shelter", type: "government", capacity: 2500, lat: 20.2828, lng: 85.8180, facilities: ["Reinforced structure", "Generator", "Food", "Medical"], contact: "1070" },
    { name: "AIIMS Bhubaneswar", type: "hospital", capacity: 700, lat: 20.2564, lng: 85.7740, facilities: ["ICU", "Burns unit", "Pharmacy", "Ambulance"], contact: "108" },
    // Vishakhapatnam (Cyclone belt)
    { name: "Andhra University Ground — Vizag", type: "school", capacity: 1500, lat: 17.7310, lng: 83.3190, facilities: ["Open area", "NDRF staging", "Medical"], contact: "District EOC" },
    { name: "Port Trust Hospital — Vizag", type: "hospital", capacity: 400, lat: 17.6868, lng: 83.2974, facilities: ["Medical", "Pharmacy", "Ambulance"], contact: "108" },
];

// Get nearest shelters to a given location, sorted by distance
export function getNearestShelters(disasterType: DisasterType, lat?: number, lng?: number, count = 4): Shelter[] {
    // If no location provided, fall back to Delhi center
    const refLat = lat ?? 28.6139;
    const refLng = lng ?? 77.2090;

    const withDistance = allShelters.map((s) => {
        const km = haversineKm(refLat, refLng, s.lat, s.lng);
        const distLabel = km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
        return { ...s, distance: distLabel, _km: km } as Shelter & { _km: number };
    });

    withDistance.sort((a, b) => a._km - b._km);

    return withDistance.slice(0, count).map(({ _km, ...shelter }) => shelter);
}

export function getGuidance(disasterType: DisasterType): DisasterGuidance {
    return guidanceData[disasterType];
}
