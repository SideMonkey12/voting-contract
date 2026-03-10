## Testing

1. AssertionError: expected ContractTransactionResponse{ …(21) } to equal 'alice'
   Pesan expected ContractTransactionResponse to equal 'alice' berarti kode tes kamu mengharapkan sebuah string (nama 'alice'), tapi fungsi yang kamu panggil sebenarnya mengembalikan sebuah objek transaksi.
   Ada dua cara umum untuk menyelesaikan ini, tergantung apa yang ingin kamu buktikan dalam tes tersebut:

   - Panggil Fungsi Getter Setelah Transaksi
     Jika kamu ingin memastikan nama sudah berubah, kamu harus memanggil fungsi "read" setelah transaksi selesai.

     ```js
     // 1. Kirim transaksi untuk merubah data
     const tx = await contract.addCandiddate("alice");
     await tx.wait(); // Tunggu hingga transaksi masuk ke block

     // 2. Panggil fungsi getter untuk mengecek hasilnya
     const currentName = await contract.getName();
     expect(currentName).to.equal("alice"); // BERHASIL
     ```

   - Cek Melalui Event
     Jika smart contract kamu memancarkan (emit) sebuah Event, kamu bisa mengecek nilai tersebut menggunakan library seperti hardhat-chai-matchers.

     ```js
     await expect(contract.addCandidate("alice"))
       .to.emit(contract, "NameChanged")
       .withArgs("alice");
     ```

2. DeclarationError: Undeclared identifier.

   ```js
        DeclarationError: Undeclared identifier.
        --> contracts/Voting.sol:41:24:
        |
        41 |         emit Candidate(nameCandidate);
        |                        ^^^^^^^^^^^^^
   ```

   Kesalahan DeclarationError: Undeclared identifier dalam Solidity berarti compiler (solc) menemukan sebuah nama variabel, fungsi, atau parameter yang tidak ia kenali di baris tersebut.
   Ada tiga kemungkinan utama mengapa nameCandidate dianggap "tidak terdeteksi":

   - Typo (Salah Ketik)
     Anda mungkin mendefinisikan variabel dengan nama sedikit berbeda,
     misalnya candidateName atau NameCandidate (ingat, Solidity bersifat case-sensitive).
   - Masalah Scope (Cakupan):
     Variabel tersebut mungkin didefinisikan di dalam fungsi lain, sehingga
     tidak bisa diakses di fungsi tempat Anda melakukan emit.
   - Lupa Parameter Fungsi
     Jika baris ini berada di dalam sebuah fungsi, Anda mungkin lupa memasukkan nameCandidate sebagai parameter input fungsi tersebut.

   Skenario salah

   ```js
       function addCandidate(string memory _name) public {
           // Variabel yang diterima adalah _name, tapi Anda memanggil nameCandidate
           emit Candidate(nameCandidate); // ERROR: Undeclared identifier
       }
   ```

   Skenario benar

   ```js
       // 1. Pastikan Event sudah didefinisikan
       event Candidate(string name);

       // 2. Gunakan nama variabel yang sesuai dengan parameter
       function addCandidate(string memory nameCandidate) public {
           // Proses logic lainnya...
           emit Candidate(nameCandidate); // BERHASIL
       }
   ```

3. Error: VM Exception while processing transaction: reverted with reason string 'Only owner can add candidates'
   Dalam testing, jika kamu mengekspektasi sebuah transaksi akan gagal, kamu tidak boleh menyimpan hasilnya ke dalam variabel const result, karena baris tersebut akan langsung melempar error sebelum sempat diperiksa oleh expect.

   Gunakan pola seperti ini:

   ```js
   // Mengetes bahwa orang lain AKAN gagal saat mencoba menambah kandidat
   await expect(
     voting.connect(otherAccount).Add_Candidate("Prabowo"),
   ).to.be.revertedWith("Only owner can add candidates");
   ```

4. Argument of type '(m: IgnitionModuleBuilder) => void' is not assignable to parameter of type '(m:IgnitionModuleBuilder) => IgnitionModuleResult<string>'.Type 'void' is not assignable to type 'IgnitionModuleResult<string>'.
   Dalam Hardhat Ignition, setiap modul harus mengembalikan objek yang berisi kontrak-kontrak yang telah didefinisikan. Jika kamu lupa menulis kata kunci return, TypeScript akan menganggap fungsi tersebut bertipe void (kosong), sehingga muncullah pesan:

   contoh salah:

   ```js
   const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

   module.exports = buildModule("MyModule", (m) => {
     const myContract = m.contract("MyContract");

     // ERROR: Tidak ada return di sini!
   });
   ```

   contoh benar:

   ```js
   const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

   module.exports = buildModule("MyModule", (m) => {
     // 1. Definisikan kontrak
     const myContract = m.contract("MyContract");

     // 2. WAJIB: Kembalikan objek yang berisi kontrak tersebut
     return { myContract };
   });
   ```
