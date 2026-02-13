# Portfolio Content Guide

## 1. Updating Text & Links
All text content is stored in `src/data/portfolio.ts`. Open this file to update:
- **Personal Info**: Name, Role, Bio, Social Links.
- **Projects**: Titles, descriptions, tech stacks, and links.
- **Skills**: Add or remove skills from lists.
- **Experience/Education**: Add new timeline entries.

## 2. Adding Images
To add project images or a profile picture:
1.  **Place the image file** inside the `public/` folder.
    - Example: `public/my-project.png`, `public/profile.jpg`.
2.  **Reference it in code**:
    - For `Hero.tsx` (Profile Pic):
      ```tsx
      <Image src="/profile.jpg" width={300} height={300} ... />
      ```
    - For `Projects.tsx` (Project Screenshots):
      Add an `image` field to your project data in `portfolio.ts` and update the component to render it using `next/image`.

## 3. Adding Your Resume
1.  **Save your resume** as `resume.pdf`.
2.  **Move it** to the `public/` folder.
3.  **Verify**: The "Download Resume" button in `Hero.tsx` already links to `/resume.pdf`.
    ```tsx
    href="/resume.pdf"
    ```

## 4. Coding Profiles
To add more coding profiles:
1.  Open `src/data/portfolio.ts`.
2.  Add a new entry to the `codingProfiles` array:
    ```typescript
    {
      name: "HackerRank",
      url: "https://hackerrank.com/yourusername",
      icon: "SiHackerrank" // You'll need to update CodingProfiles.tsx to handle new icons
    }
    ```
