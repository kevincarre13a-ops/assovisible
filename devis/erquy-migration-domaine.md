# erquy-enscene.fr — état du domaine et de la messagerie (relevé du 8 décembre 2026)

Source : base publique AFNIC (RDAP) et requêtes DNS publiques. Le code de transfert n'est volontairement pas noté ici.

## Domaine
- Registraire : PlanetHoster. Serveurs de noms : nsa / nsb / nsc.n0c.com (PlanetHoster).
- Expiration : 19 mars 2027.
- Titulaire : un membre de l'association (coordonnées dans le registre AFNIC, non recopiées ici). Joignable difficilement : prévoir un contact de secours et mettre à jour le titulaire avant l'échéance.

## Messagerie (reste chez PlanetHoster, abonnement à conserver)
Adresses utilisées :
- contact@erquy-enscene.fr : site
- newsletter@erquy-enscene.fr : mailings

Enregistrements DNS actuels à reproduire à l'identique en cas de changement de zone :

| Nom | Type | Valeur |
|---|---|---|
| erquy-enscene.fr | A | 146.88.238.236 (ancien site, sera remplacé par le nouveau) |
| erquy-enscene.fr | MX | 0 mail.erquy-enscene.fr. |
| mail.erquy-enscene.fr | CNAME | erquy-enscene.fr. ⚠️ |
| erquy-enscene.fr | TXT | v=spf1 a mx ip4:146.88.238.236 ~all |
| default._domainkey.erquy-enscene.fr | TXT | v=DKIM1; k=rsa; p=… (clé PlanetHoster, à recopier intégralement depuis la zone) |
| _dmarc.erquy-enscene.fr | TXT | v=DMARC1; p=none |

## Piège principal
`mail.erquy-enscene.fr` est un alias (CNAME) du domaine racine. Dès que la racine pointera vers le nouveau site, le serveur mail suivrait et **les e-mails ne seraient plus reçus**.

Avant de basculer le site :
1. Remplacer le CNAME `mail` par un enregistrement **A `mail` → 146.88.238.236** (serveur PlanetHoster).
2. Garder le MX vers `mail.erquy-enscene.fr`.
3. Remplacer le SPF par `v=spf1 mx ip4:146.88.238.236 ~all` (le `a` désignerait le nouvel hébergeur), plus l'`include` de l'outil d'envoi des mailings s'il en utilise un.
4. Recopier la clé DKIM `default._domainkey` et le DMARC.
5. Après bascule : tester l'envoi et la réception sur contact@ et newsletter@, et l'accès au webmail.

## À demander
- Avec quel outil sont envoyés les mailings depuis newsletter@ (serveur PlanetHoster, Brevo, autre) ? Cela détermine le SPF/DKIM à conserver.
- Un accès au compte PlanetHoster (ou une personne pouvant modifier la zone DNS), si l'on garde le domaine chez eux.
