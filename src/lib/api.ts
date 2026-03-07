const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

export interface HeroContent {
    title: string;
    subtitle: string;
    ctaText: string;
}

export interface AboutContent {
    title: string;
    description: string;
}

export interface ProgramItem {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export interface ProgramsContent {
    title: string;
    items: ProgramItem[];
}

export interface ContactContent {
    title: string;
    address: string;
    phone: string;
    email: string;
}

export interface LandingContent {
    hero: HeroContent;
    about: AboutContent;
    programs: ProgramsContent;
    contact: ContactContent;
}

// Fetch all content
export async function getContent(): Promise<LandingContent> {
    const res = await fetch(`${API_URL}/content`, {
        cache: 'no-store',
    });
    if (!res.ok) throw new Error('Failed to fetch content');
    return res.json();
}

// Update a section (requires auth)
export async function updateSection<T>(
    section: keyof LandingContent,
    data: T,
    token: string
): Promise<T> {
    const res = await fetch(`${API_URL}/content/${section}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update content');
    const result = await res.json();
    return result.data;
}

// Admin login
export async function login(
    username: string,
    password: string
): Promise<{ token: string; username: string }> {
    const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
}

// Verify token
export async function verifyToken(token: string): Promise<boolean> {
    try {
        const res = await fetch(`${API_URL}/auth/verify`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await res.json();
        return data.valid;
    } catch {
        return false;
    }
}

// ============ Governance API ============

export interface GovernanceItem {
    id: string;
    title: string;
    pdfUrl: string;
}

export interface GovernanceSection {
    id: string;
    title: string;
    image: string;
    items: GovernanceItem[];
}

// Fetch all governance sections
export async function getGovernanceSections(): Promise<GovernanceSection[]> {
    const res = await fetch(`${API_URL}/governance`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch governance sections');
    return res.json();
}

// Fetch single governance section
export async function getGovernanceSection(id: string): Promise<GovernanceSection> {
    const res = await fetch(`${API_URL}/governance/${id}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch governance section');
    return res.json();
}

// Create a governance section
export async function createGovernanceSection(
    data: { title: string; image: string },
    token: string
): Promise<GovernanceSection> {
    const res = await fetch(`${API_URL}/governance/sections`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create section');
    return res.json();
}

// Update a governance section
export async function updateGovernanceSection(
    id: string,
    data: { title?: string; image?: string },
    token: string
): Promise<GovernanceSection> {
    const res = await fetch(`${API_URL}/governance/sections/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update section');
    return res.json();
}

// Delete a governance section
export async function deleteGovernanceSection(id: string, token: string): Promise<void> {
    const res = await fetch(`${API_URL}/governance/sections/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to delete section');
}

// Create a governance item
export async function createGovernanceItem(
    sectionId: string,
    data: { title: string; pdfUrl: string },
    token: string
): Promise<GovernanceItem> {
    const res = await fetch(`${API_URL}/governance/sections/${sectionId}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create item');
    return res.json();
}

// Update a governance item
export async function updateGovernanceItem(
    sectionId: string,
    itemId: string,
    data: { title?: string; pdfUrl?: string },
    token: string
): Promise<GovernanceItem> {
    const res = await fetch(`${API_URL}/governance/sections/${sectionId}/items/${itemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update item');
    return res.json();
}

// Delete a governance item
export async function deleteGovernanceItem(
    sectionId: string,
    itemId: string,
    token: string
): Promise<void> {
    const res = await fetch(`${API_URL}/governance/sections/${sectionId}/items/${itemId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to delete item');
}

// Upload a PDF file
export async function uploadGovernancePdf(
    file: File,
    token: string
): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('pdf', file);
    const res = await fetch(`${API_URL}/governance/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
    });
    if (!res.ok) throw new Error('Failed to upload PDF');
    return res.json();
}
