export type Access = 'free' | 'premium' | 'vip'
export type PlanId = 'standard' | 'premium' | 'vip'
export type ResourceType = 'video' | 'pdf' | 'replay' | 'guide' | 'edu'

export interface Instructor { id: string; name: string; title: string; bio: string; country: string; hue: number }
export interface Module { title: string; lessons: number; duration: string }
export interface Course {
  id: string; title: string; instructorId: string; description: string; access: Access
  price?: string; duration: string; level: string; category: string; hue: number
  objectives: string[]; program: Module[]; students: number; published: boolean
}
export interface Resource {
  id: string; title: string; type: ResourceType; description: string; access: Access
  author: string; date: string; meta: string; tags: string[]; views: number; published: boolean; hue: number
}
export interface Member {
  id: string; name: string; country: string; city: string; title: string; company: string
  sector: string; project: string; bio: string; website: string; email: string; hue: number; since: string
}
export type PostKind = 'post' | 'announcement' | 'opportunity' | 'partnership'
export interface Comment { id: string; author: string; text: string; when: string }
export interface Post {
  id: string; authorName: string; authorTitle: string; authorHue: number; authorPhoto?: string | null
  kind: PostKind; content: string; when: string; likes: number; liked: boolean
  comments: Comment[]; reported?: boolean; pinned?: boolean
}
export interface Consultant {
  id: string; name: string; title: string; expertise: string[]; bio: string; duration: string
  price: string; slots: { id: string; label: string; vip?: boolean }[]; rating: number; sessions: number
  hue: number; active: boolean
}
export interface Booking { id: string; consultantId: string; consultantName: string; slot: string; duration: string; price: string; ref: string }
export interface Participant {
  id: string; name: string; email: string; phone: string
  status: 'Officiel' | 'Invité' | 'Liste d’attente'
  activation: 'Activé' | 'Code envoyé' | 'Non activé' | 'Suspendu'
}
export interface ActivationCode { code: string; participant: string; status: 'Non utilisé' | 'Utilisé' | 'Expiré'; date: string }
export interface AccessRequest {
  id: string; name: string; email: string; country: string; date: string; message: string
  inList: boolean; status: 'pending' | 'approved' | 'rejected'
}
export interface AdminMember { id: string; name: string; email: string; plan: PlanId; joined: string; lastSeen: string; status: 'Actif' | 'Suspendu' }
export interface Profile {
  fullName: string; bio: string; country: string; city: string; company: string; title: string
  sector: string; website: string; linkedin: string; twitter: string; instagram: string
  photo: string | null; hue: number
}
