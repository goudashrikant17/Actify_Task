import * as React from "react";

import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

function Head() {

  const navigate = useNavigate()

  return (
    <div className=" flex justify-between py-8 items-center">
      <div>
        <h1 className=" text-2xl font-bold">Contact List</h1>
        <p className=" text-sm font-semibold">Here is a List of Contact</p>
      </div>


      <div className=" space-x-3 ">
        <button className=" border py-2 px-2 font-medium rounded-sm">
          <img
          onClick={()=>navigate("/notFound")}
          className=" cursor-pointer"
            src="https://imgs.search.brave.com/RQB7O70U2wIOrEY9Eo_Z_zk19W8kiATSMShW29Mnm2c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaWNvbi1pY29u/cy5jb20vMTgyNi9Q/TkcvNTEyLzQyMDIx/MDZleGNlbGxvZ29t/aWNyb3NvZnRtcy0x/MTU1ODJfMTE1NzE5/LnBuZw"
            alt="Exal"
            width={15}
          />
        </button>
        <button className=" border py-1 px-3 font-medium rounded-sm cursor-pointer">
          View
        </button>
        <input
          className=" border rounded-md py-1 px-1 pl-2"
          type="text"
          placeholder="Search"
        />
      </div>
    </div>
  );
}

function Table({ className, ...props }) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto "
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className, ...props }) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b bg-sky-300", className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0 border text-[15px]", className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      )}
      {...props}
    />
  );
}

function TableHead({ className, ...props }) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  );
}

function TableCaption({ className, ...props }) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("text-muted-foreground mt-4 text-sm", className)}
      {...props}
    />
  );
}

export {
  Head,
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
