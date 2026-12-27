import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), tailwindcss(), {
        name: 'fikrax-landing-pages',
        apply: 'build',
        writeBundle({dir}) {
          const root=dir || 'dist';
          const shell=readFileSync(path.join(root,'index.html'),'utf8');
          const pages=[["solutions/business-intelligence","Business Intelligence & Automated Reporting","Know how your business is performing without chasing reports."],
            ["solutions/business-automation","Business Process Automation","Reduce repetitive work that consumes your team’s time."],
            ["solutions/ai-knowledge-systems","AI Knowledge & Assistance Systems","Give employees answers without searching through scattered documents."],
            ["solutions/custom-software","Custom Business Software","Run your operations with software designed around your business."],
            ["solutions/data-infrastructure","Data Infrastructure & Integration","Build a reliable, connected foundation for reporting, automation and AI."],
            ["solutions/web-platforms","Web Platforms & Digital Experiences","Make it easier for customers to find, compare and buy from you online."],
            ["demos/business-intelligence","Business Intelligence System","Compare sales, margins and inventory across branches."],
            ["demos/workflow-automation","Workflow Automation System","Process an invoice, resolve a mismatch and approve payment for posting."],
            ["demos/business-software","Custom Business Software","Find an order, check inventory and move a shipment forward."],
            ["demos/ai-knowledge-assistant","AI Knowledge Assistant","Ask sample questions and check the source behind each answer."],
            ["assessment","Free Business Assessment","Identify bottlenecks, prioritize improvements and decide what to measure."]];
          for(const [route,label,description] of pages){
            const title=(label+(route.startsWith('demos/')?' Demo':'')+' | FikraX').replaceAll('&','&amp;');
            const url='https://www.fikraxtech.com/'+route;
            const folder=path.join(root,route);
            mkdirSync(folder,{recursive:true});
            writeFileSync(path.join(folder,'index.html'),shell.replace(/<title>.*?<\/title>/,
              '<title>'+title+'</title><meta name="description" content="'+description+'"><link rel="canonical" href="'+url+'"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'"><meta property="og:url" content="'+url+'">'));
          }
        }
      }],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
