import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">页面未找到</h2>
        <p className="text-gray-600 mb-6">请检查地址是否正确</p>
        <Link
          href="/"
          className="px-6 py-3 bg-[#F97316] text-white rounded-full hover:bg-orange-600 transition-colors"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
