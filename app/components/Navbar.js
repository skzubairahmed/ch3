import Link from "next/link"

export default function Navbar(){
    return(
        <div className="navbar container-fluid bg-white p-3">
            <div className="flex items-center flex-row justify-between">
                <div className="flex flex-row">
                    <h1 className="nav-home text text-xl text-black">
                        Chandrayaan - 3
                    </h1>
                </div>

                <div className="flex flex-row">
                    <Link target="_blank" href="https://buymeacoffee.com/skzubairahmed">
                        <h2 className="text text-md text-black">
                            Buy me a coffee!
                        </h2>
                    </Link>
                </div>
            </div>
        </div>
    )
} 