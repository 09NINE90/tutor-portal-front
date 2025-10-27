import type {IPost} from "@/types/post.interface";

const posts: IPost[] = [
    {
        id: 1,
        title: 'Introduction to React Hooks',
        content: 'React Hooks revolutionized how we write functional components by allowing us to use state and lifecycle methods without classes. The most commonly used hooks are useState and useEffect.',
        author: 'Sarah Chen'
    },
    {
        id: 2,
        title: 'The Future of Artificial Intelligence',
        content: 'AI continues to transform industries from healthcare to finance. Recent advancements in large language models like GPT-4 show incredible potential for natural language understanding and generation.',
        author: 'Dr. Michael Torres'
    },
    {
        id: 3,
        title: 'Healthy Eating on a Budget',
        content: 'Eating nutritious food doesn\'t have to be expensive. Focus on seasonal produce, bulk buying grains, and meal prepping to save money while maintaining a balanced diet.',
        author: 'Emma Rodriguez'
    },
    {
        id: 4,
        title: 'Getting Started with Python Programming',
        content: 'Python is an excellent language for beginners due to its simple syntax and readability. Start with basic data types, control structures, and gradually move to more complex concepts.',
        author: 'David Kim'
    },
    {
        id: 5,
        title: 'Sustainable Living Tips',
        content: 'Reducing your environmental impact can be simple: use reusable bags, reduce water consumption, opt for public transportation, and support local sustainable businesses.',
        author: 'Lisa Wang'
    },
    {
        id: 6,
        title: 'The Importance of Mental Health',
        content: 'Prioritizing mental health is crucial for overall well-being. Regular exercise, mindfulness practices, and maintaining social connections can significantly improve mental resilience.',
        author: 'Dr. James Patterson'
    },
    {
        id: 7,
        title: 'Travel Photography Essentials',
        content: 'Capture stunning travel photos by understanding composition, lighting, and storytelling. Don\'t forget to research your destination and be ready for spontaneous moments.',
        author: 'Alex Thompson'
    },
    {
        id: 8,
        title: 'Blockchain Technology Explained',
        content: 'Blockchain is more than just cryptocurrency. This decentralized ledger technology has applications in supply chain management, voting systems, and digital identity verification.',
        author: 'Maria Gonzalez'
    },
    {
        id: 9,
        title: 'Home Workout Routine',
        content: 'You don\'t need a gym membership to stay fit. Bodyweight exercises like push-ups, squats, and planks can be done anywhere and provide an effective full-body workout.',
        author: 'Chris Johnson'
    },
    {
        id: 10,
        title: 'Learning a New Language: Tips and Tricks',
        content: 'Consistency is key when learning a new language. Use language apps, watch movies with subtitles, practice with native speakers, and don\'t be afraid to make mistakes.',
        author: 'Sophie Martin'
    }
];

function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function getPosts(): Promise<IPost[]> {
    await delay(1000);
    return posts;
}

export async function getPostById(id: number): Promise<IPost | undefined> {
    await delay(500);
    const allPosts = await getPosts();
    return allPosts.find(post => post.id === id);
}
