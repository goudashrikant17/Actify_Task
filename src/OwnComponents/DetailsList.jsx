import React, { useState } from "react";

import PaginationCom from "../OwnComponents/PaginationCom";
import fakeEmployeeData from "../assets/fakeData.json";

import {
  Head,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useSelector } from "react-redux";

const DetailsList = () => {
  const employees = useSelector((state) => state.employee);
  // console.log(employees);
  const [fakeEmployee, setFakeEmployee] = useState(fakeEmployeeData);
  // console.log(fakeEmployee);

  // ---------------------------------------------------------
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalItems = fakeEmployee.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // ---------------------------------------------------------

  const paginatedData = fakeEmployee.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // -----------------------------------------------------

  // -----------------------------------------------------

  return (
    <div className=" rounded-2xl border pb-6 shadow-gray-400 px-5 ">
      <Head></Head>
      <Table>
        {/* <TableCaption>A list of your Employees.</TableCaption> */}
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Contact Owner</TableHead>
            <TableHead>Account Name</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Created Date</TableHead>
            <TableHead>Contact LOG</TableHead>
            <TableHead>Contact Source</TableHead>
            <TableHead>Contact Status</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedData.map((employee, index) => {
            return (
              <TableRow key={index}>
                <>
                  <TableCell>{employee.Contact_Owner}</TableCell>
                  <TableCell>{employee.Account_Name}</TableCell>
                  <TableCell className=" text-blue-700 font-medium">
                    {employee.Name}
                  </TableCell>
                  <TableCell>{employee.Email}</TableCell>
                  <TableCell>{employee.Phone}</TableCell>
                  <TableCell>{employee.Created_Data}</TableCell>
                  <TableCell>{employee.Contact_LOG}</TableCell>
                  <TableCell>{employee.Contact_Source}</TableCell>
                  <TableCell>{employee.Contact_Status}</TableCell>
                </>
              </TableRow>
            );
          })}
          {employees.map((employee) => {
            return (
              <TableRow>
                <>
                  <TableCell>{employee.contactOwner}</TableCell>
                  <TableCell>{employee.accountName}</TableCell>
                  <TableCell className=" text-blue-700 font-medium">
                    {employee.fullName}
                  </TableCell>
                  <TableCell>{employee.email}</TableCell>
                  <TableCell>{employee.phone}</TableCell>
                  <TableCell>{employee.createdDate}</TableCell>
                  <TableCell>{employee.contactLog}</TableCell>
                  <TableCell>{employee.contactSource}</TableCell>
                  <TableCell>{employee.contactStatus}</TableCell>
                </>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* <Pagination/> */}
      <PaginationCom
        currentPage={currentPage}
        totalPages={totalPages}
        onNext={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        onPrevious={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
      />
    </div>
  );
};

export default DetailsList;
