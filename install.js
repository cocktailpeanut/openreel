module.exports = {
  run: [
    {
      when: "{{!exists('app')}}",
      method: "shell.run",
      params: {
        message: "git clone https://github.com/Augani/openreel-video.git app"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "pnpm install"
      }
    }
  ]
}
