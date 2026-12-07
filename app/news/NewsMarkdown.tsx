import Markdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styles from './news.module.css';

const components: Components = {
  table: ({ children }) => (
    <div className={`table-scroll ${styles.table}`}>
      <table className="spec-table">{children}</table>
    </div>
  ),
};

export function NewsMarkdown({ children }: { children: string }) {
  return (
    <Markdown skipHtml remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </Markdown>
  );
}
