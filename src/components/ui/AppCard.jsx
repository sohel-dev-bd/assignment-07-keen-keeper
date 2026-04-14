import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaDownload, FaStar } from "react-icons/fa";


const AppCard = ({ app }) => {
  return (
    <Link href={`/apps/${app.id}`} className="card bg-base-100 shadow-sm">
      <figure className="">
        <Image src={app.image} alt={app.title} height={200} width={200} className="rounded-full h-[100px] w-auto mt-2" />
      </figure>
      <div className="card-body text-center">

          <h2 className="card-title items-center justify-center ">{app.name}</h2>

          <h2 className="card-title mx-3 items-center justify-center ">{app.time}</h2>



        <div>
          <p className="border p-2 bg-[#c0eccf] rounded-4xl text-semibold ">{app.tags} </p>
        </div>

        <div>
          <p className="border p-2 bg-[#ef4444] rounded-4xl text-sm">{app.status} </p>
        </div>

      </div>
    </Link>
  );
};

export default AppCard;
