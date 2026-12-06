import { Template } from 'e2b'

export const template = Template()
  .fromImage('e2bdev/base')
  .setUser('root')
  .runCmd('apt-get update && apt-get install -y ca-certificates curl git')
  .runCmd('curl -fsSL https://deb.nodesource.com/setup_22.x -o /tmp/nodesource_setup.sh && bash /tmp/nodesource_setup.sh && apt-get install -y nodejs && apt-get clean')
  .setUser('user')
  .runCmd('mkdir -p /home/user/app')
  .setWorkdir('/home/user/app')
  .runCmd('node --version && npm --version && git --version')
  .runCmd('echo "React sandbox ready"')
