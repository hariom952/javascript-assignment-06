1//

function createSetter(obj) {
    obj.setter = function () {
        console.log(this.name);
    };
}
let user = { name: "Utkarsh" };

createSetter(user);
user.setter();  

2//

function deleteRollNo(obj) {
    if ('rollno' in obj) {
        delete obj.rollno;
    }

    return !('rollno' in obj);  
}

let student = {
    name: "Utkarsh",
    rollno: 129
};

const isDeleted = deleteRollNo(student);
console.log(isDeleted ? "True" : "False"); 


3//
function checkPackage(obj) {
    if (obj.salary > 500000) {
        return "Dream";
    } else {
        return "NotDream";
    }
}


let student1 = {
    salary: 100000
};

console.log(checkPackage(student1)); 

4//

function hasParameter(obj) {
    if (Object.keys(obj).length === 0) {
        return "false";
    } else {
        return "true";
    }
}

let inputObject = { name: "Utkarsh" };  
console.log(hasParameter(inputObject)); 

let emptyObject = {};  
console.log(hasParameter(emptyObject)); 

5//

function mergeObjects(obj1, obj2) {
    let mergedObj = { ...obj1, ...obj2 };
    return mergedObj;
}

let object1 = {
    name: "Utkarsh",
    id: 129
};

let object2 = {
    state: "Haryana",
    code: 121009
};

let result = mergeObjects(object1, object2);
console.log(result);


6//

function objectMultiplier(obj, N) {
    obj.id = obj.id * N;
    obj.houseno = obj.houseno * N;
    return obj;
}

let N = 2;
let obj = {
    id: 12,
    houseno: 146
};

let result2 = objectMultiplier(obj, N);
console.log(result2);

7//

function Check(obj) {
    return obj.p1 + obj.p2 + obj.p3;
}

let obj4 = {
    p1: 1,
    p2: 2,
    p3: 3
};
let result3 = Check(obj4);
console.log(result3);  


8//

function isSameObject(obj, new_name, new_id) {
    if (obj.name === new_name && obj.id === new_id) {
        return "true";
    } else {
        return "false";
    }
}

let obj5 = {
    name: "Utkarsh",
    id: 2
};

let new_name = "Prepbytes";
let new_id = 3;

let result5 = isSameObject(obj, new_name, new_id);
console.log(result5);  


