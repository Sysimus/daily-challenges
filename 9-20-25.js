/*
File Storage

Given a file size, a unit for the file size, and hard drive capacity in gigabytes (GB), return the number of files the hard drive can store using the following constraints:

    The unit for the file size can be bytes ("B"), kilobytes ("KB"), or megabytes ("MB").
    Return the number of whole files the drive can fit.
    Use the following conversions:

Unit 	Equivalent
1 B 	1 B
1 KB 	1000 B
1 MB 	1000 KB
1 GB 	1000 MB

For example, given 500, "KB", and 1 as arguments, determine how many 500 KB files can fit on a 1 GB hard drive.
*/

function numberOfFiles(fileSize, fileUnit, driveSizeGb) {
let B = 1;
let KB = 1000*B;
let MB = 1000*KB;
let GB = 1000*MB;
let TB = 1000*GB;
if (fileUnit === "B") {
  fileUnit = B;
}
if (fileUnit === "KB") {
  fileUnit = KB;
}
if (fileUnit === "MB") {
  fileUnit = MB;
}
if (fileUnit === "GB") {
  driveUnit = GB;
}
if (fileUnit === "TB") {
  driveUnit = TB;
}

  return Math.floor((driveSizeGb*GB)/  (fileSize*fileUnit));
}