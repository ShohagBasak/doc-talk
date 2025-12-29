const getStoreDoc = () =>{

 const storedDocSTR = localStorage.getItem("docList");

 if (storedDocSTR){
    const storedDocData = JSON.parse(storedDocSTR);
    return storedDocData;
}
else{
    return[];
}
}
const addToStoreDB = (id) =>{

    const storedDocData = getStoreDoc();
    
    if(storedDocData.includes(id)){
        alert ('this data already exist')

    } 
    else{
        storedDocData.push(id);
        const docData = JSON.stringify(storedDocData);
        localStorage.setItem("docList",docData);
    }
}
 const removeFromStoreDB = (id) => {
    const storedDocData = getStoreDoc();
    
    // Sob somoy number hisebe compare korben
    const remainingDocs = storedDocData.filter(docId => parseInt(docId) !== parseInt(id));
    
    localStorage.setItem("docList", JSON.stringify(remainingDocs));
};
export {addToStoreDB, removeFromStoreDB, getStoreDoc};