(function(root){"use strict";
const factors=Object.freeze({easy:.75,medium:1,hard:1.4});
function targetSeconds(d,grid){if(!Object.hasOwn(factors,d)||!Number.isInteger(grid)||grid<3||grid>13)throw RangeError("Invalid jigsaw challenge");return 30*Math.pow(grid*grid/36,1.15)*factors[d];}
function points(d,grid,ms){if(!Number.isFinite(ms)||ms<=0)throw RangeError("Invalid completion time");return Math.max(1,Math.round(1000*targetSeconds(d,grid)/Math.max(.1,ms/1000)));}
root.ElfJigsawScoring=Object.freeze({targetSeconds,points});})(globalThis);