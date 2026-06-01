import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import "highlight.js/styles/github-dark.css";

const container = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] as any },
  },
};

interface WriteupPageProps {
  content: string;
  title: string;
  date?: string;
}

const WriteupPage: React.FC<WriteupPageProps> = ({ content: raw, title, date }) => {
  const content = raw
    .replace(/==(.+?)==/g, "<mark>$1</mark>")
    .replace(/^```([a-zA-Z0-9_+-]+)=/gm, "```$1");

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] as any }}
      className="max-w-4xl mx-auto px-6 py-12 font-literata text-[17px] leading-[1.65] tracking-tight text-black bg-white"
    >
      <motion.div variants={container} initial="hidden" animate="visible">
        <motion.div variants={item} className="mb-8">
          <Link
            to="/"
            className="text-[15px] text-black/50 hover:text-black transition-colors duration-200 tracking-tight"
          >
            ← back
          </Link>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-[28px] font-normal mb-1 tracking-tight leading-[1.2]"
        >
          {title}
        </motion.h1>
        {date && (
          <motion.p
            variants={item}
            className="text-[17px] font-normal text-black/50 mb-8 tracking-tight"
          >
            {date}
          </motion.p>
        )}

        <motion.div variants={item} className="space-y-5">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkBreaks]}
            rehypePlugins={[rehypeRaw, rehypeHighlight]}
            components={{
              h1: ({ node, ...props }) => (
                <h1 className="text-[26px] font-normal mt-10 mb-4 leading-[1.25]" {...props} />
              ),
              h2: ({ node, ...props }) => (
                <h2 className="text-[22px] font-normal mt-10 mb-4 leading-[1.3]" {...props} />
              ),
              h3: ({ node, ...props }) => (
                <h3 className="text-[19px] font-normal mt-8 mb-3 leading-[1.3]" {...props} />
              ),
              p: ({ node, ...props }) => (
                <p className="my-3 leading-[1.6] font-normal" {...props} />
              ),
              strong: ({ node, ...props }) => (
                <span className="font-normal" {...props} />
              ),
              ul: ({ node, ...props }) => (
                <ul className="list-disc pl-5 my-3 space-y-1 font-normal" {...props} />
              ),
              ol: ({ node, ...props }) => (
                <ol className="list-decimal pl-5 my-3 space-y-1 font-normal" {...props} />
              ),
              table: ({ node, ...props }) => (
                <div className="overflow-x-auto my-4">
                  <table className="w-full border-collapse text-[15px] font-normal" {...props} />
                </div>
              ),
              thead: ({ node, ...props }) => (
                <thead className="border-b border-black/30" {...props} />
              ),
              th: ({ node, ...props }) => (
                <th className="text-left px-2 py-1 font-normal text-black" {...props} />
              ),
              td: ({ node, ...props }) => (
                <td className="px-2 py-1 align-top border-b border-black/10 break-all" {...props} />
              ),
              code: ({ node, className, children, ...props }: any) => {
                const isBlock = className?.includes("language-") || className?.includes("hljs");
                if (!isBlock) {
                  return (
                    <code className="writeup-inline-code text-[15px]" {...props}>
                      {children}
                    </code>
                  );
                }
                return (
                  <code className={`${className ?? ""} text-[14.5px]`} {...props}>
                    {children}
                  </code>
                );
              },
              pre: ({ node, ...props }: any) => (
                <pre
                  className="bg-[#0d1117] rounded-lg p-3 my-3 overflow-x-auto"
                  {...props}
                />
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </motion.div>
      </motion.div>
    </motion.main>
  );
};

export default WriteupPage;
