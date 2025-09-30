import React from 'react';

const AboutPanel: React.FC = () => {
  return (
    <div className="bg-light-panel dark:bg-dark-panel rounded-lg flex flex-col h-full overflow-y-auto p-6 md:p-8">
      <div className="border-b border-light-border dark:border-dark-border pb-4 mb-6">
        <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">
          About Pageva
        </h2>
        <p className="text-md text-light-text-secondary dark:text-dark-text-secondary mt-1">
          Generate complete websites from a single prompt.
        </p>
      </div>
      <div className="space-y-8 text-light-text-primary dark:text-dark-text-primary">
        
        <section>
            <h3 className="text-lg font-semibold mb-2">What is Pageva?</h3>
            <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed">
                Pageva is an AI-powered application that generates complete, functional websites from a single text prompt. Leveraging Google's Gemini API, it provides a live preview, a full file explorer for the generated code, and a version history to track your project's evolution. It's designed to accelerate the web development process, from initial idea to a full code repository.
            </p>
        </section>

        <section>
            <h3 className="text-lg font-semibold mb-2">Developer</h3>
            <div className="flex items-center space-x-4">
                <div>
                    <p className="font-semibold">Gokul G</p>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Programmer & Creator</p>
                </div>
            </div>
             <div className="mt-4 flex flex-col space-y-2 text-sm">
                <a href="https://www.instagram.com/gokul20082025" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-light-text-secondary dark:text-dark-text-secondary hover:text-brand dark:hover:text-brand transition-colors">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.2,5.2 0,0 1,16.2 22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.2,5.2 0,0 1,7.8 2M7.6,4A3.6,3.6 0,0 0,4 7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0,0 0,20 16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0,0 1,18.5 6.75A1.25,1.25 0,0 1,17.25 8A1.25,1.25 0,0 1,16 6.75A1.25,1.25 0,0 1,17.25 5.5M12,7A5,5 0,0 1,17 12A5,5 0,0 1,12 17A5,5 0,0 1,7 12A5,5 0,0 1,12 7M12,9A3,3 0,0 0,9 12A3,3 0,0 0,12 15A3,3 0,0 0,15 12A3,3 0,0 0,12 9Z" /></svg>
                    <span>@gokul20082025</span>
                </a>
                <a href="mailto:legendgokul608@gmail.com" className="flex items-center gap-3 text-light-text-secondary dark:text-dark-text-secondary hover:text-brand dark:hover:text-brand transition-colors">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4 20H20A2,2 0 0,0 22 18V6C22,4.89 21.1,4 20,4Z" /></svg>
                    <span>legendgokul608@gmail.com</span>
                </a>
                <a href="https://github.com/gokul20008" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-light-text-secondary dark:text-dark-text-secondary hover:text-brand dark:hover:text-brand transition-colors">
                     <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21V19.21C6.73,19.64 6.13,17.91 6.13,17.91C5.69,16.77 5,16.42 5,16.42C4.12,15.82 5.06,15.84 5.06,15.84C6,15.91 6.48,16.83 6.48,16.83C7.3,18.31 8.81,17.85 9.32,17.62C9.4,17.05 9.65,16.68 9.86,16.47C7.53,16.2 5.07,15.31 5.07,11.55C5.07,10.45 5.45,9.56 6.09,8.88C6,8.63 5.73,7.78 6.17,6.72C6.17,6.72 7,6.43 9.5,8.13C10.33,7.9 11.17,7.8 12,7.8C12.83,7.8 13.67,7.9 14.5,8.13C17,6.43 17.83,6.72 17.83,6.72C18.27,7.78 18,8.63 17.91,8.88C18.55,9.56 18.93,10.45 18.93,11.55C18.93,15.32 16.46,16.2 14.12,16.47C14.4,16.73 14.66,17.22 14.66,18.05V21C14.66,21.27 14.81,21.58 15.32,21.5C19.13,20.16 22,16.41 22,12A10,10 0 0,0 12,2Z" /></svg>
                    <span>gokul20008</span>
                </a>
            </div>
        </section>

      </div>
    </div>
  );
};

export default AboutPanel;