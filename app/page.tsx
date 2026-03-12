import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex min-h-screen max-w-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-24 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <h1 className="mx-auto w-full text-center text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Demo project to display users{" "}
          </h1>
          <Link
            href={"/users"}
            className="border rounded-md hover:scale-95 px-8 py-4 hover:backdrop-blur-2xl"
          >
            Click here to View Users Table
          </Link>
        </div>
      </main>
    </div>
  );
}
