const form = document.querySelector("form");
const thead = document.getElementById("thead");
const data = document.getElementById("data");
const nameInput = document.getElementById("name");
const  Address= document.getElementById("Address");
const Telephone = document.getElementById("Telephone");
const Email = document.getElementById("email");
const Web = document.getElementById("Web");
const btn = document.querySelector("button");

let database

window.onload = () => {
    let request = window.indexedDB.open('contacts', 1)
    request.onerror = () => {
        console.log('Database failed to open')
    }
    request.onsuccess = () => {
        console.log('Database opened successfully')
        database = request.result;
        displayData();
    }
     form.onsubmit = (e) => {
        e.preventDefault()
        let newItem = { name: nameInput.value, address: Address.value, telephone: Telephone.value, email: Email.value, url: Web.value };
        console.log(newItem);
        let transaction = database.transaction(['contacts'], 'readwrite');
        let objectStore = transaction.objectStore('contacts');
        var request = objectStore.add(newItem)
 
        request.onsuccess = () => {
            nameInput.value = '';
            Address.value = '';
            Telephone.value = '';
            Email.value = '';
            Web.value = '';
        };
 
        transaction.oncomplete = () => {
            console.log('Transaction completed: database modification finished.');
            displayData();
        };
 
        transaction.onerror = () => {
            console.log('Transaction not opened due to error');
        };
    }
    request.onupgradeneeded = (e) => {
        let db = e.target.result;
        let objectStore = db.createObjectStore('contacts', { keyPath: 'id', autoIncrement:true });
 
        objectStore.createIndex('name', 'name', { unique: false });
        objectStore.createIndex('address', 'address', { unique: false });
        objectStore.createIndex('telephone', 'telephone', { unique: false });
        objectStore.createIndex('email', 'email', { unique: false });
        objectStore.createIndex('url', 'url', { unique: false });
 
        console.log('Database setup complete');
      };
    function displayData(){

        while(data.firstChild){
            data.removeChild(data.firstChild)
        }
        let objectStore = database.transaction('contacts').objectStore('contacts');
        objectStore.openCursor().onsuccess = (e) => {
            let cursor = e.target.result;
            if(cursor){
                let tr = document.createElement('tr');
                let tdName = document.createElement('td');
                let tdAddress = document.createElement('td');
                let tdTelephone = document.createElement('td');
                let tdEmail = document.createElement('td');
                let tdWeb = document.createElement('td');
                tr.appendChild(tdName);
                tr.appendChild(tdAddress);
                tr.appendChild(tdTelephone);
                tr.appendChild(tdEmail);
                tr.appendChild(tdWeb);
                data.appendChild(tr);
                tdName = tdName.textContent = cursor.value.name;
                tdAddress = tdAddress.textContent = cursor.value.address;
                tdTelephone = tdTelephone.textContent = cursor.value.telephone;
                tdEmail = tdEmail.textContent = cursor.value.email;
                tdWeb = tdWeb.textContent = cursor.value.url;
                tr.setAttribute('data-contact-id', cursor.value.id);
                let deleteBTN = document.createElement("button");
              
                tr.appendChild(deleteBTN);
                deleteBTN.textContent = 'Delete';
                deleteBTN.onclick = deleteItem;
                cursor.continue();
            }
            else{
                if(!data.firstChild){
                    let p = document.createElement('p');
                    p.textContent = 'No Contact Stored';
                    data.appendChild(p);
                }
                console.log("All Datas have been displayed");

            }
        }
       
    }
    function deleteItem(e){
        let contactId = Number(e.target.parentNode.getAttribute('data-contact-id'));
        let transaction = database.transaction(['contacts'], 'readwrite');
        let objectStore = transaction.objectStore('contacts') ;
        let request = objectStore.delete(contactId);

        transaction.oncomplete = () => {
            e.target.parentNode.parentNode.removeChild(e.target.parentNode);
            console.log('Contact'+ contactId + 'deleted');
            if(!data.firstChild){
                let para = document.createElement('p');
                para.textContent = 'No notes stored.';
                data.appendChild(para);
            }
        };
    }
}
