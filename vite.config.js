// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                comments:    resolve(__dirname, "./Web_Files/html/comments.html"),
                createPost:    resolve(__dirname, "./Web_Files/html/createPost.html"),
                filters:     resolve(__dirname, "./Web_Files/html/filters.html"),
                for_you:  resolve(__dirname, "./Web_Files/html/for-you.html"),
                homePage: resolve(__dirname, "./Web_Files/html/homePage.html"),
                loginPage:  resolve(__dirname, "./Web_Files/html/loginPage.html"),
                myPosts:  resolve(__dirname, "./Web_Files/html/myPosts.html"),
                notificationPage:  resolve(__dirname, "./Web_Files/html/notificationPage.html"),
                bookmarked:  resolve(__dirname, "./for_you_page/bookmarked_page/bookmarked.html")
               
            }
        }
    }
});