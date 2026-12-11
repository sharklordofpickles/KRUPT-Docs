import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export default defineConfig({
 site: 'https://sharklordofpickles.github.io',
 base: '/KRUPT-Docs',
 integrations: [starlight({title:'KRUPT', description:'Performance-first Roblox development framework', customCss:['./src/styles/theme.css'], sidebar:[
 {label:'Overview',items:['overview','architecture']},
 {label:'Engine',items:['systems','networking']},
 {label:'Development',items:['validation','roadmap']}
 ]})]
});