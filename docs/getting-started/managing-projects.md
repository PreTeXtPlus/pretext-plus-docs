---
sidebar_position: 5
---

# Managing Projects

## The Projects Dashboard

Your **Projects Dashboard** — **Projects** or the PreTeXt.Plus logo in the site's navigation bar, or **Account ▸ Projects** in the editor — starts with a row of your four most recently updated [collections](#collections). Below it are your five most recently edited projects, followed by up to five **Shared with me**: projects where you are a [collaborator](/editor/collaborators/). **Show more projects →** and **Show more shared projects →** open the full lists.

Use the search box at the top to find a project by title, among both your own and shared projects.

Each project card shows the project's visibility, its description, the state of each of its outputs, and when it was last edited — plus, for a shared project, who owns it. It has two buttons: **Manage** opens the project's page, and **Write** opens the editor.

## The project page

Everything that happens outside the editor lives on the project's page:

| | |
|---|---|
| **Visibility on your public profile** | Private, Unlisted, or Public. See [Project visibility](/building/publishing/#project-visibility). |
| **Description** | A short summary, also shown on your public profile. Change it with **Edit description**. |
| **Write** | Opens the [editor](/editor/overview/). **Manage project** in the editor's top bar brings you back here. |
| **Make a copy** | Duplicates the project into your account. See below. |
| **Download source** | A zip that PreTeXt-CLI can build as is. See [Download source](/building/publishing/#download-source). |
| **Share source** | A read-only view of the source that others can copy. Not offered while the project is Private. |
| **Outputs** | Configure, build, and publish. See [Build outputs](/building/outputs/) and [Build settings](/building/build-settings/). |
| **Collaborators** | Invite co-authors, or hand the project to one of them. See [Collaborators](/editor/collaborators/). |
| **Collections** | Which of your [collections](#collections) hold the project. Owner only. |
| **Images** | A gallery of the project's images. Add and edit them in the editor — see [Images](/editor/assets/). |
| **Automatic backups** | Earlier versions of the project, to restore as a new project. See [below](#automatic-backups). |

If the editor could not save some items, a warning at the top of the project page lists them. They are missing from builds, copies, and downloads until you open each one in the editor and correct it — usually by giving it a unique ID.

## Copying a project

**Make a copy** creates **Copy of *title*** in your account, with its own divisions, snippets, images, preamble, and output configuration. The copy starts out **Private**, with no builds and nothing published. Copied images count toward your [asset limit](/getting-started/accounts-and-limits/).

You can copy someone else's project too, as long as it is not Private: open its **Share source** link and choose **copy this project**.

## Automatic backups

While a project's owner has a [subscription](/getting-started/accounts-and-limits/), PreTeXt.Plus backs the project up automatically as it is edited, keeping up to four backups: roughly 10 minutes, 1 hour, 3 hours, and 1 day behind the latest changes. They are listed under **Automatic backups** on the project page.

**Restore as new project** creates a separate, Private project in your account from that backup, titled with the backup's date; the project itself is left as it is. Collaborators can restore backups too.

If the owner's subscription lapses, no new backups are taken, but the existing ones can still be restored.

## Collections

A collection groups related projects — a course sequence, a series, a reading list — in the order you choose. A project can be in any number of collections, but only its owner can add it to one.

- **Create one** with **+ New collection** on the Collections page (**All collections →** on the dashboard), or from **Collections** on a project's page, which adds that project to it. Give it a name, a description if you like, and a **Short name for links**; leave that blank to make one from the name.
- **Add projects** from the collection's page with **Add a project**, or tick collections on a project's page and click **Save collections**.
- **Reorder** with **↑** and **↓** beside each project. **Remove** takes a project out without deleting it.
- **Edit** on the collection's page changes its details, and has **Delete this collection** at the bottom. Deleting a collection never deletes its projects.

If you hand a project to a co-author, it leaves your collections.

### Sharing a collection

A collection starts out **Private**: only you can see it. Subscribers can change its **Visibility**:

| Visibility | Who can see the collection |
|---|---|
| **Private** | Only you. |
| **Unlisted** | Anyone with its link. |
| **Public** | Anyone with its link, and it is listed on your [public profile](/getting-started/accounts-and-limits/#your-public-profile). |

The link is `pretext.plus/@yourname/short-name`, so you need a username first; **View public page** opens it. Visitors see the collection's description and each project in it with its description, published outputs, and **View source** link. Private projects stay hidden from them, even in a shared collection. Search engines are asked to index only Public collections.

If your subscription lapses, your shared collections are hidden from everyone else until you subscribe again.

## Deleting a project

**Delete this project**, at the bottom of the project page, removes the project, all of its build outputs, and its automatic backups. It cannot be undone.

Only the owner can delete a project. To leave a project with a co-author instead, [transfer ownership](/editor/collaborators/#transferring-ownership) first.
