const STORAGE_KEYS = {
    POSTS: 'edu_posts',
    CONNECTIONS: 'edu_connections',
    GROUPS: 'edu_groups',
    MESSAGES: 'edu_messages',
    NOTIFICATIONS: 'edu_notifications'
};

const get = (key) => JSON.parse(localStorage.getItem(key) || '[]');
const set = (key, data) => localStorage.setItem(key, JSON.stringify(data));

export const storage = {
    getPosts: () => get(STORAGE_KEYS.POSTS),
    savePost: (post) => {
        const posts = get(STORAGE_KEYS.POSTS);
        posts.unshift({ ...post, id: Date.now(), createdAt: new Date() });
        set(STORAGE_KEYS.POSTS, posts);
    },
    getConnections: () => get(STORAGE_KEYS.CONNECTIONS),
    addConnection: (userId, connectionId) => {
        const connections = get(STORAGE_KEYS.CONNECTIONS);
        connections.push({ id: Date.now(), from: userId, to: connectionId, status: 'pending' });
        set(STORAGE_KEYS.CONNECTIONS, connections);
    },
    getGroups: () => get(STORAGE_KEYS.GROUPS),
    createGroup: (group) => {
        const groups = get(STORAGE_KEYS.GROUPS);
        groups.push({ ...group, id: Date.now(), members: [group.createdBy] });
        set(STORAGE_KEYS.GROUPS, groups);
    }
};
