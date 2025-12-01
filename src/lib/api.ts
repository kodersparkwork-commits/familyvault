const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface FamilyMember {
  _id?: string;
  name: string;
  age: number;
  relation: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  address?: string;
  headOfFamily?: string;
  familyMembers?: FamilyMember[];
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Profile {
  total_storage_gb: number;
  used_storage_mb: number;
}

export interface Photo {
  _id: string;
  fileName: string;
  fileSizeMB: number;
  eventCategory: string;
  storagePath: string;
  uploadedDate: string;
}

class ApiClient {
  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Auth
  async register(data: {
    email: string;
    password: string;
    fullName: string;
    phone: string;
    address: string;
    headOfFamily: string;
    familyMembers: Array<{ name: string; age: number; relation: string }>;
  }): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (response.token) {
      localStorage.setItem('token', response.token);
    }
    return response;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (response.token) {
      localStorage.setItem('token', response.token);
    }
    return response;
  }

  async getCurrentUser(): Promise<{ user: User }> {
    const response = await this.request<{ user: { _id: string; email: string; fullName: string; phone?: string; address?: string; headOfFamily?: string; familyMembers?: FamilyMember[] } }>('/auth/me');
    return {
      user: {
        id: response.user._id,
        email: response.user.email,
        fullName: response.user.fullName,
        phone: response.user.phone,
        address: response.user.address,
        headOfFamily: response.user.headOfFamily,
        familyMembers: response.user.familyMembers,
      }
    };
  }

  async updateProfile(data: {
    fullName?: string;
    phone?: string;
    address?: string;
    headOfFamily?: string;
    familyMembers?: Array<{ name: string; age: number; relation: string }>;
  }): Promise<{ message: string; user: User }> {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Storage
  async getProfile(): Promise<Profile> {
    return this.request<Profile>('/storage/profile');
  }

  async purchaseStorage(storageGB: number): Promise<{ message: string; totalStorageGB: number }> {
    return this.request('/storage/purchase', {
      method: 'POST',
      body: JSON.stringify({ storageGB }),
    });
  }

  // Photos
  async uploadPhotos(files: File[], eventCategory: string): Promise<{ message: string; count: number }> {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('photos', file);
    });
    formData.append('eventCategory', eventCategory);

    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/photos/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Upload failed' }));
      throw new Error(error.error || 'Upload failed');
    }

    return response.json();
  }

  async getPhotos(): Promise<Photo[]> {
    return this.request<Photo[]>('/photos');
  }

  getPhotoUrl(photoId: string): string {
    return `${API_BASE_URL}/photos/${photoId}/file`;
  }

  async deletePhoto(photoId: string): Promise<{ message: string }> {
    return this.request(`/photos/${photoId}`, {
      method: 'DELETE',
    });
  }

  async deletePhotos(photoIds: string[]): Promise<{ message: string; count: number }> {
    return this.request('/photos', {
      method: 'DELETE',
      body: JSON.stringify({ photoIds }),
    });
  }
}

export const api = new ApiClient();

