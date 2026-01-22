import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa"

export default function SocialLinks() {
  return (
    <div className="flex justify-center space-x-6 mt-6">
      <a href="https://linkedin.com/in/username" target="_blank" rel="noreferrer" className="text-gray-700 hover:text-blue-700 text-3xl transition-colors">
        <FaLinkedin />
      </a>
      <a href="https://github.com/username" target="_blank" rel="noreferrer" className="text-gray-700 hover:text-black text-3xl transition-colors">
        <FaGithub />
      </a>
      <a href="https://twitter.com/username" target="_blank" rel="noreferrer" className="text-gray-700 hover:text-blue-500 text-3xl transition-colors">
        <FaTwitter />
      </a>
    </div>
  )
}
