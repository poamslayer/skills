# POAMSlayer Skills

**Teach your AI agent to think like someone who’s been through a CMMC Level 2 assessment.**

Ask “Can our IT provider open this drawing?” and your agent will ask what’s in the drawing, who needs access, and which systems will store a copy.

## Set up your agent

Install the [POAMSlayer CLI](https://github.com/poamslayer/poamslayer-cli#readme) first. Then, from your project directory, install all the skills using a GitHub account with access to this private repo.

```sh
git clone https://github.com/poamslayer/skills.git "$HOME/poamslayer-skills"
npx skills add "$HOME/poamslayer-skills"
```

Start with this prompt.

> Run `setup-poamslayer` and help me scope my CMMC assessment.
