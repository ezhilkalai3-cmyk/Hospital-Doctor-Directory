\# Hospital Doctor Directory



A full-stack web application to manage hospital doctors and allow patients to view available doctors.



\## Technologies Used

\- Frontend: React.js

\- Backend: Java, Spring Boot

\- Database: MySQL

\- Authentication: Spring Security and JWT



\## Features

\- User Registration and Login

\- Admin and Patient Roles

\- Add, View, Update and Delete Doctors (Admin)

\- View Doctor Details (Patient)

\- JWT-based Authentication



\## Requirements

\- Java JDK

\- Node.js and npm

\- MySQL

\- VS Code



\## Backend Setup

1\. Clone or download this repository.

2\. Open the Backend folder.

3\. Configure your own MySQL database credentials.

4\. Set the environment variables `DB\_PASSWORD` and `JWT\_SECRET`.

5\. Run:



```bash

.\\mvnw.cmd spring-boot:run

```



\## Frontend Setup

1\. Open another terminal.

2\. Navigate to the Frontend folder.

3\. Install dependencies:



```bash

npm install

```



4\. Start the application:



```bash

npm run dev

```



\## Database Configuration



Create or use a MySQL database named `hospitaldb`.



Set these environment variables on your system:



\- `DB\_PASSWORD`: Your own MySQL password

\- `JWT\_SECRET`: A secret key of at least 32 characters



Never share your actual database password or JWT secret publicly.

