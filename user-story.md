# User Story Template

## User Story 1
**As a** new user,  
**I want to** register an account,  
**So that** I can access the GiftLink platform.

**Acceptance Criteria:**
- User can fill in first name, last name, email, and password
- User receives a JWT token upon successful registration
- Duplicate emails are rejected

---

## User Story 2
**As a** registered user,  
**I want to** log in to my account,  
**So that** I can browse and manage gift listings.

**Acceptance Criteria:**
- User can log in with email and password
- Invalid credentials show an error message
- Successful login stores auth token in session

---

## User Story 3
**As a** user,  
**I want to** browse all available gift items,  
**So that** I can find items I need.

**Acceptance Criteria:**
- Homepage displays all available gifts
- Each item shows name, category, and condition
- Items load from the backend API

---

## User Story 4
**As a** user,  
**I want to** search gifts by category,  
**So that** I can quickly find relevant items.

**Acceptance Criteria:**
- Search bar filters items by category
- Results update dynamically
- Empty results show a friendly message

---

## User Story 5
**As a** user,  
**I want to** view the details of a gift item,  
**So that** I can decide if I want it.

**Acceptance Criteria:**
- Clicking an item opens a detail page
- Detail page shows full description, condition, and age
- Back button returns to the main listing

---

## User Story 6
**As a** user,  
**I want to** update my profile information,  
**So that** my account details stay current.

**Acceptance Criteria:**
- User can update first and last name
- Changes are saved to the database
- Confirmation message shown on success

---

## User Story 7
**As a** donor,  
**I want to** list a household item for giving away,  
**So that** others can benefit from items I no longer need.

**Acceptance Criteria:**
- Authenticated users can submit a new gift listing
- Listing requires name, category, condition, and description
- New item appears in the main listing immediately

---

## User Story 8
**As a** user,  
**I want to** filter gifts by condition,  
**So that** I can find items in the quality I prefer.

**Acceptance Criteria:**
- Filter options include Like New, Good, Excellent
- Filtered results show only matching items
- Filter can be combined with category search
