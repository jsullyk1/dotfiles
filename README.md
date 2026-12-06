# A Dotfiles Repo

## The Dotfiles Creed 

These are my dotfiles.
There are many like it, but these ones are mine.
My dotfiles are my best friend. They are my life.
I must master my dotfiles as I must master my life.
My dotfiles without me are useless. Without my dotfiles I am useless.
I must edit truer than my competition. 
I will spare no keystroke lest my efficiency suffer.
My dotfiles and myself know that what counts in the CLI is not the buttons we press
nor the nerd fonts we posess. We know its the LOCs we delete and the code we leave behind.
My dotfiles live, even as I, because they are my life.
Thus I will learn the keybindings as a brother.
I will learn their weaknesses, their strength, their opts and their plugins.
I will ever guard my dotfiles against the ravages of bit rot and time.
I will keep my dotfiles clean and ready. We will become part of each other.
Before CLI I swear this creed. 
My dotfiles and myself are the masters of our terminal.
So be it.

## Installing

The configuration, tools and setup contained here is intended to be idempotently install
ed by running `install.sh.` Individual shell scripts should be runnable singly if only
certain functionality is required. Each should be self contained with the exception 
that most will require bootstrap be run first.


### WezTerm

Install WezTerm and the **JetBrainsMono Nerd Font Mono** font on the machine
running the terminal, then deploy the configuration:

```sh
./wezterm.sh
```

On Linux/macOS this uses Stow. In WSL it discovers the Windows user profile
through Windows interop and copies the config to `%USERPROFILE%\.wezterm.lua`,
backing up any different existing config first. Reruns are safe; run it again
after changing the repo config because the Windows copy is not a symlink.
`./terminal.sh` also uses this installer automatically in WSL instead of
installing Linux Kitty. Windows interop must be enabled; the installer does
not install WezTerm or fonts on Windows.

`wezterm/.wezterm.lua` matches Kitty's OneDark Pro palette, font size, 96%
background opacity, 10px padding, and initial 100-column by 20-row window.
Background blur is macOS-only. Ctrl+h/j/k/l remain available to Herdr and Neovim.
On Windows, the config also searches the per-user Windows font directory.

### Pi

Pi's `one-dark-warmer` theme matches Herdr and Neovim's OneDark Warmer
palette. It leaves the main background to Kitty or WezTerm and uses Herdr's
surface colors for messages and tool panels.

```sh
stow --no-folding -t "$HOME" pi
```

Run this from the repo root, then select `one-dark-warmer` under **Theme** in
Pi's `/settings`. If Pi was already open, run `/reload` first. Stow links only
the theme and the exit extension; Pi's settings, credentials, and sessions
stay local. When
updating the palette, keep `pi/.pi/agent/themes/one-dark-warmer.json` in sync
with `[theme.custom]` in `herdr/.config/herdr/config.toml`.

Type `exit` or `/exit` at Pi's prompt to quit gracefully. The built-in `/quit`
still works.

### Telescope Info

(From the nvim kickstarter scripts)

Telescope is a fuzzy finder that comes with a lot of different things that
it can fuzzy find! It's more than just a "file finder", it can search
many different aspects of Neovim, your workspace, LSP, and more!

The easiest way to use Telescope, is to start by doing something like:
 :Telescope help_tags

After running this command, a window will open up and you're able to
type in the prompt window. You'll see a list of `help_tags` options and
a corresponding preview of the help.

Two important keymaps to use while in Telescope are:
 - Insert mode: `<c-/>`
 - Normal mode: `?`

This opens a window that shows you all of the keymaps for the current
Telescope picker. This is really useful to discover what Telescope can
do as well as how to actually do it!

See `:help telescope` and `:help telescope.setup()`

