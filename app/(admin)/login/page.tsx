import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <>
      <main className="flex h-screen max-h-screen bg-white">
        {/* kiri */}
        <section className="w-1/2">
          {/* atas */}
          <div className="bg-primary ring-primary/15 flex h-1/4 flex-col justify-center gap-2 rounded-br-full pl-20 text-white ring-10">
            <h3 className="text-4xl">Selamat Datang Kembali</h3>
            <span className="text-2xl">
              Silakan masuk untuk mengelola <br />
              restoran anda
            </span>
          </div>
          {/* Form */}
          <div className="flex h-3/4 items-center justify-center">
            <form className="flex w-1/2 flex-col gap-8">
              <label>
                <span className="-ml-8">Email</span>
                <input
                  type="text"
                  className="p-3focus:outline-none mt-1 w-full rounded-md border p-3"
                  required
                />
              </label>
              <label>
                <span className="-ml-8">Password</span>
                <input
                  type="password"
                  className="mt-1 w-full rounded-md border px-3 py-3 focus:outline-none"
                  required
                />
              </label>

              <Link href={"/login"} className="self-end">
                forgot password
              </Link>

              <div className="mt-12 flex flex-col gap-5">
                <button className="rounded-md border border-black bg-black py-3 text-white">
                  Sign in
                </button>
                <button className="flex justify-center gap-3 rounded-md border py-3">
                  <Image
                    src={"/google-icon.png"}
                    width={20}
                    height={20}
                    alt={""}
                  />{" "}
                  <span>Sign in with google</span>
                </button>
              </div>
            </form>
          </div>
        </section>
        {/* kanan */}
        <section className="relative w-1/2">
          <Image
            src={"/bg-login.png"}
            fill
            alt={""}
            className="object-cover object-center"
          />
        </section>
      </main>
    </>
  );
}
