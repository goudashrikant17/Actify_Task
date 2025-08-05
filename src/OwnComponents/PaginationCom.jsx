import React from "react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const PaginationCom = ({ currentPage, totalPages, onNext, onPrevious }) => {
  return (
    // <div>
    //   <Pagination>
    //     <PaginationContent>
    //       <PaginationItem>
    //         <PaginationPrevious href="#"

    //         />
    //       </PaginationItem>
    //       <PaginationItem>
    //         <PaginationLink href="#">1</PaginationLink>
    //       </PaginationItem>
    //       <PaginationItem>
    //         <PaginationEllipsis />
    //       </PaginationItem>
    //       <PaginationItem>
    //         <PaginationNext href="#" />
    //       </PaginationItem>
    //     </PaginationContent>
    //   </Pagination>
    // </div>
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onPrevious();
            }}
            className={
              currentPage === 1 ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>

        {Array.from({ length: totalPages }).map((_, index) => (
          <PaginationItem key={index}>
            <PaginationLink
              href="#"
              isActive={index + 1 === currentPage}
              onClick={(e) => {
                e.preventDefault();
                onNext(index + 1);
              }}
            >
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNext();
            }}
            className={
              currentPage === totalPages ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default PaginationCom;
