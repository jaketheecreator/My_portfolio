import ExternalLinkIcon from './ExternalLinkIcon';
import EmailMenu from './EmailMenu';

interface ContactLink {
  name: string;
  url: string;
  value: string;
  icon: 'email' | 'x' | 'github' | 'linkedin' | 'dribbble';
}

interface FooterProps {
  email?: string;
  contactLinks?: ContactLink[];
}

const IconComponent = ({ type }: { type: ContactLink['icon'] }) => {
  const iconClass = "w-4 h-4";
  
  switch (type) {
    case 'email':
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    case 'x':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'github':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case 'dribbble':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.84-.188-.042-.327-.073-.327-.073s.312-2.433.653-4.68c2.068 1.042 3.66 2.807 4.687 4.279zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.686 8.686 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.704zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" />
        </svg>
      );
    default:
      return null;
  }
};

export default function Footer({ email, contactLinks }: FooterProps) {
  const defaultLinks: ContactLink[] = contactLinks || [
    { name: 'Email', url: `mailto:${email || ''}`, value: email || '', icon: 'email' },
    { name: 'X.com', url: 'https://x.com', value: '@username', icon: 'x' },
    { name: 'GitHub', url: 'https://github.com', value: '@username', icon: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com', value: '/in/username', icon: 'linkedin' },
    { name: 'Dribbble', url: 'https://dribbble.com', value: '@username', icon: 'dribbble' },
  ];

  return (
    <footer className="mt-24 mb-16">
      <div className="space-y-4">
        {defaultLinks.map((link, index) => link.icon === 'email' ? (
          <EmailMenu
            key={index}
            email={link.url.replace(/^mailto:/, '')}
            placement="up"
            className="w-full flex items-center gap-3 text-base text-zinc-400 font-light hover:text-white transition-colors group cursor-pointer"
          >
            <IconComponent type={link.icon} />
            <span>{link.name}</span>
            <span className="flex-1 text-right">{link.value}</span>
            <ExternalLinkIcon className="w-3 h-3" />
          </EmailMenu>
        ) : (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-base text-zinc-400 font-light hover:text-white transition-colors group"
          >
            <IconComponent type={link.icon} />
            <span>{link.name}</span>
            <span className="flex-1 text-right">{link.value}</span>
            <ExternalLinkIcon className="w-3 h-3" />
          </a>
        ))}
      </div>
      <div className="mt-12 text-center">
        <p className="text-sm text-zinc-500 font-light">
          Designed with love by Amana
        </p>
      </div>
    </footer>
  );
}
