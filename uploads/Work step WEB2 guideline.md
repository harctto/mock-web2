# Sitemap\&Elements Guideline

Bottom nav bar menu

- [Home]()  
- [Game]()  
- [Search]()  
- [Chat]() (for easy user access)  
- [Account]()

Screen list

- Splash screen  
- Auth  
  - Sign in   
  - Sign up  
  - Forgot password  
- [Home]()  
  - [Notifications]()  
  - [Community]()  
    - Community Creation  
    - Community Details  
    - Community Chat screen  
    - Community Game List  
      - Community game details (with community leaderboard)  
  - Avatar play  
- [Game]()  
  - Game details (with global leaderboard)  
  - Playgame  
  - Game summary  
- [Search]()  
- [Chat]()  
  - Friend list / Recent chat (Tabs in same screen)  
  - Chat screen  
  - User profile  
- [Account]()  
  - Archivement  
  - Game history  
  - Settings  
  - Shop

# Home

**For screen / For discuss / For remark**  
Home screen (Elements to Include)

- Header ([Notifications]() (with red dot if have noti) / currency e.g., coin)  
- Username / avatar / account / level  
- Model Preview  
  - Show model \-\> for anyone who has one  
  - Show something (e.g., shop icon, image) \-\> for anyone who does not have an avatar model yet  
  - OR a fixed default model for every new user  
  - Click to play with avatar in Avatar play screen  
- Event announcement section   
  - e.g., Daily news banner  
  - Should be banner-styled  
  - Suggested to support **carousel** styling  
- Communities section  
  - Listed community name and image community’s profile  
  - Design must support an empty data state.  
  - See all button to **Community Screen**  
- Top Games section  
  - Listed top game by player ( review or play )  
    - Image  
    - Game name  
  - Design must support an empty data state.  
  - See all button to **Game Screen**  
- Categories section  
  - Listed game category  
    - Action  
    - Racing  
    - e.t.c.

# Notifications

**For screen / For discuss / For remark**  
Notifications screen (Elements to Include)

- Header (with back button)  
- Tabs section (All, Unread)  
- Notification list  
  - Icon (if needed)  
  - Title  
  - Description  
  - Date & Time  
  - Unread mark  
  - Design must support an empty data state.

# Community

**For screen / For discuss / For remark**  
**Ref: [Figma](https://www.figma.com/community/file/1345377598978872081) or others you can find.**  
Community screen (Elements to Include)

- Header (with back button / create your community(or not in header))  
- All communities section (like community at [Home]())  
- Tabs (My feed & My communities)  
  - My feed  
    - All posted from all communities you joined  
    - Element should be show which community is posted and who / date & time  
    - Maybe like and share score (game) in that community   
  - My communities  
    - List of all community you joined  
    - Can be click to Community details

Community details screen (Elements to Include)

- Header (with back button & community name)  
- Community banner (optional)  
- About community  
- User joined list  
- Post section  
  - Create post  
  - Others post list  
- Game  
  - Design must support an empty data state.  
- Chat  
- Community leaderboard (optional)  
  - Design must support an empty data state.

Community chat screen (Elements to Include)

- Like group chat  
- Design must support an empty data state.

Community creation screen (Elements to Include)

- Choose image / Name  
- Description  
- e.t.c.

Community game list screen (Elements to Include)

- Like [Game]()

# Game

**For screen / For discuss / For remark**  
Game screen (Elements to Include)

- Header ( with back button )  
- Top games section  
  - Visible only main game screen not community game screen  
- Game List   
  - Image cover  
  - Game name  
  - Category tags  
- Filter section (at bottom of screen)

Game detail screen (Elements to Include)

- Header ( with back button )  
- Game banner  
- Detail section  
  - Game image cover  
  - Game name  
  - Category tags  
- Screenshot or Game video preview (GIF)  
  - Design must support an empty data state.  
- Leaderboard (depends on click from community or global)  
  - Design must support an empty data state.  
- Game description   
- Review & Rating   
  - Design must support an empty data state.  
- Play game button bar (at bottom of screen)  
  - Left  
    - Favorite game  
  - Right  
    - Play game button

Play game screen 

- WebGL

Summary screen (Elements to Include)

- Header  
  - Game name  
- Game banner  
- Date\&Time played  
- Score  
  - Score number  
  - (optional) Reward \-\> coins / game currency  
- Leaderboard (depends on community or global)  
- Back to (home, community, game screen)

# Search

**For screen / For discuss / For remark**  
Search screen (Elements to Include)

- Header   
  - Full width search textfield (Instagram Ref)   
- Popular game today section (Games)  
  - Game Image cover  
  - Game name  
  - Category tags  
  - Design must support an empty data state.  
  - Hide this section if search  
- Popular search  
  - Game name  
  - Design must support an empty data state.  
  - Hide this section if search  
- Recent search  
  - Clear all button  
  - Design must support an empty data state.  
- Game list results (After search)  
  - Hide if “not” search

# Chat

**For screen / For discuss / For remark**  
Chat screen (Elements to Include)

- Header   
- Tabs  
  - Friend list  
    - Search & add friend  
    - List of friend  
  - Recent chat (with unread count)  
    - Search friend  
  - Requested friend  
    - List of friend requested  
- Design must support an empty data state.

Inside-Chat screen (Elements to Include)

- Header (with back button, Avatar, username)  
- Chat section  
- Textfield (at bottom of screen)  
- Design must support an empty data state.

User profile screen (Elements to Include)

- Header  
- Avatar  
- Username  
- Level  
- Action (block / delete friend / add)

# Account

**For screen / For discuss / For remark**  
Account screen (Elements to Include)

- \[Avatar\]  
- PlayerName  
- Level  
- EXP Bar  
- \================================  
- Currencies  
- Coins / diamond / e.t.c  
- \================================  
- Tabs (optional)  
- Overview | Stats | Collection (optional)  
- \================================  
- Achievements (optional)  
- Played history  
- Shop  
- Settings

# Shops

**For screen / For discuss / For remark**  
Shop screen (Elements to Include)

- Avatar & price  
- Currency  
- Top-up (in-app purchase)  
- Anything else

# Settings

**For screen / For discuss / For remark**  
Settings screen (Elements to Include)

- Language (?)  
- App version  
- Log out  
- Anything else

# Work step

- **[Authentication]()**  
- [**Playgame**]()  
- [**Community step**]()

# Authentication

**For screen / For discuss / For remark**  
Authentication steps

1. **Splash screen**  
2. **Sign In screen**  
   - Sign In With Google  
   - Sign In With Apple ID  
   - Sign In With Email  
     - Go to **Join with email screen**  
       - Can go to **Forgot Password Screen**  
- Can go to **Sign Up Screen**  
  - Sign In With Discord  
  - Sign In With X  
  - Play as Guest  
3. Account creation steps  
   1. If new user  
      1. Go to **Create account screen**  
         1. Username  
         2. Avatar selection  
         3. ….(if more)  
   2. If exist user  
      1. Go to **Home screen**  
   3. If guest user  
      1. Go to **Home screen** (with auto generated username)

# Playgame

**For screen / For discuss / For remark**  
Playgame steps  
**\*\*There is no multiplayer support yet**

1. Single Player (Global score leaderboard)  
   1. From **Home screen**  
      1. Access by Top Games section  
         1. Pick game  
         2. Go to **Game detail screen**  
         3. Play button to **Play game screen**  
         4. **Summary screen** with score and leaderboard (global)  
         5. Back to **Home screen**  
      2. Access by categories  
         1. Pick category game  
         2. Go to **Game list screen (with filter)**  
         3. Pick game  
         4. Go to **Game detail screen**  
         5. Play button to **Play game screen**  
         6. **Summary screen** with score and leaderboard (global)  
         7. Back to **Home screen**  
   2. From Game bottom nav bar  
      1. Pick game without or with filter  
      2. Go to **Game detail screen**  
      3. Play button to **Play game screen**  
      4. **Summary screen** with score and leaderboard (global)  
      5. Back to **Home screen**  
2. Community Player (Community score leaderboard)  
   1. Go to **Community screen**  
      2. Pick community  
      3. Go to game section  
      4. Pick game  
      5. Go to **Game detail screen**  
      6. Play button to **Play game screen**  
      7. **Summary screen** with score and leaderboard  (Community leaderboard)

# Community Step

**For screen / For discuss / For remark**  
Community steps

1. Create community  
   1. Press community section from Home screen  
   2. Press create community icon on top right corner of screen  
   3. Input all details required  
      1. Image  
      2. Name  
      3. Description  
      4. Banner  
2. Join community  
   1. Press community section from Home screen  
   2. Search or click community you want to join  
3. Play game in community  
   1. Written in [Playgame]()  
   2. Maybe you can share game score as post in community  
4. Chat in community  
   1. Press community section from Home screen  
   2. Press My communities tab  
   3. Press which community you joined  
   4. Press chat icon  
5. Post in community  
   1. Press community section from Home screen  
   2. Press My communities tab  
   3. Press which community you joined  
   4. Press create post  
   5. Input post detail  
   6. Posted