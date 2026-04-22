export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  description: string;
  gifUrl?: string; // Placeholder for user to add later
}

export const skills: Skill[] = [
  {
    id: 'creative-storytelling',
    name: 'Creative Storytelling',
    level: 95,
    description: 'Crafting compelling narratives that captivate audiences from start to finish. I specialize in structuring content to build emotional connections, using pacing, music synchronization, and visual metaphors to tell stories that resonate with viewers and keep them engaged throughout.',
    gifUrl: '/gifs/creative-storytelling.gif', // Placeholder
  },
  {
    id: 'color-grading',
    name: 'Color Grading',
    level: 88,
    description: 'Professional color correction and grading to establish mood, enhance storytelling, and create visual consistency. I work with DaVinci Resolve and Premiere Pro to achieve cinematic looks, from subtle corrections to bold stylized grades that define the visual identity of each project.',
    gifUrl: '/gifs/color-grading.gif', // Placeholder
  },
  {
    id: '3d-motion',
    name: '3D & Motion Graphics',
    level: 75,
    description: 'Creating stunning 3D elements and motion graphics using Blender, After Effects, and Cinema 4D. From logo animations to complex 3D scenes, I bring static ideas to life with dynamic visuals that add production value and professional polish to any project.',
    gifUrl: '/gifs/3d-motion.gif', // Placeholder
  },
  {
    id: 'ai-integration',
    name: 'AI Integration',
    level: 82,
    description: 'Leveraging cutting-edge AI tools to enhance workflow efficiency and creative possibilities. I integrate AI-powered solutions for upscaling, noise reduction, background removal, generative fill, and automated editing tasks to deliver faster turnarounds without compromising quality.',
    gifUrl: '/gifs/ai-integration.gif', // Placeholder
  },
  {
    id: 'engaging-techniques',
    name: 'Engaging Techniques',
    level: 92,
    description: 'Mastering the art of audience retention through strategic editing choices. I use techniques like dynamic pacing, attention-grabbing hooks, seamless transitions, sound design, and visual effects to maximize watch time and keep viewers coming back for more.',
    gifUrl: '/gifs/engaging-techniques.gif', // Placeholder
  },
];
