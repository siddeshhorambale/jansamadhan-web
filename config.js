import { createClient } from 'https://cdn.jsdelivr.net/npm/@insforge/sdk/+esm';

// InsForge Initialize Variables
const INSFORGE_URL = 'https://ugs77rez.us-east.insforge.app'; // Your URL
const INSFORGE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5NDQ1ODB9.uFnYzRg4-ou5QwPbf8ijjOhXZh4A3wvXw8gvyZ2jXpM'; // Your full ik_ key here

// Expose object explicitly globally for legacy non-module DOM scripts to latch onto alongside ES support
export const client = createClient({
    baseUrl: INSFORGE_URL,
    anonKey: INSFORGE_ANON_KEY
});

// Explicit global exposure required for routing DOM clicks securely across modules 
window.client = client;
