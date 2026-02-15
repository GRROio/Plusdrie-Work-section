export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  backgroundColor: string;
  textColor: string;
  size: 'small' | 'medium' | 'large';
  videoUrl?: string; // Optional video for extra flair if desired, we'll primarily use images for now
}