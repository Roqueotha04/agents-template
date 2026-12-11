const URL_PATTERN = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]])/g;

interface LinkifiedTextProps {
  text: string;
  linkClassName?: string;
}

export function LinkifiedText({ text, linkClassName = "font-semibold text-sky underline underline-offset-2" }: LinkifiedTextProps) {
  const segments = text.split(URL_PATTERN);
  return (
    <>
      {segments.map((segment, index) =>
        index % 2 === 1 ? (
          <a
            key={index}
            href={segment}
            target="_blank"
            rel="noopener noreferrer"
            className={`break-all ${linkClassName}`}
          >
            {segment}
          </a>
        ) : (
          segment
        ),
      )}
    </>
  );
}
