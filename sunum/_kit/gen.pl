#!/usr/bin/perl
# Rotaweb sunum üretici: perl gen.pl data.pl [slug]
use strict; use warnings; use utf8; use JSON::PP; use File::Path qw(make_path);
binmode STDOUT,':encoding(UTF-8)';
my $src=do{local $/; open my $f,"<:encoding(UTF-8)",$ARGV[0] or die $!; <$f>};
my $data=eval $src; die $@ if $@;
my @biz=@$data;
my $only=$ARGV[1];
my $ROOT='..'; my $BASE='https://rotawebstudio.com/sunum';
my $J=JSON::PP->new->canonical->pretty;
sub esc{my $t=shift//'';$t=~s/&(?!amp;|#)/&amp;/g;$t=~s/</&lt;/g;$t=~s/>/&gt;/g;$t=~s/"/&quot;/g;$t}
sub img{my($id,$w)=@_;"https://images.unsplash.com/photo-$id?w=".($w||1600)."&amp;q=70&amp;auto=format&amp;fit=crop"}
sub mono{my($L,$ini)=@_;
 return qq{<svg class="mono" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor"/><circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width=".5"/><text x="24" y="30" text-anchor="middle" font-family="var(--h)" font-size="17" font-style="italic" fill="currentColor">$ini</text></svg>} if $L eq 'a';
 return qq{<svg class="mono" viewBox="0 0 48 48" aria-hidden="true"><rect x="1" y="1" width="46" height="46" rx="14" fill="currentColor"/><text x="24" y="31" text-anchor="middle" font-family="var(--h)" font-weight="700" font-size="18" fill="var(--acfg)">$ini</text></svg>} if $L eq 'b';
 return qq{<svg class="mono" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2c12 0 22 8 22 21s-9 23-22 23S2 37 2 24 12 2 24 2z" fill="currentColor"/><text x="24" y="30.5" text-anchor="middle" font-family="var(--h)" font-weight="700" font-size="17" fill="var(--acfg)">$ini</text></svg>} if $L eq 'c';
 return qq{<svg class="mono" viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2"/><text x="24" y="33" text-anchor="middle" font-family="var(--h)" font-size="22" fill="currentColor">$ini</text></svg>};
}
my $ARR='<span class="ar" aria-hidden="true">→</span>';
for my $b (@biz){
 next if $only && $b->{slug} ne $only;
 for my $vi (0..1){
  my $v=$b->{v}[$vi]; my $L=$v->{L}; my $dir="$ROOT/$b->{slug}/$v->{dir}";
  my %P=( ''=>'index', 'hizmetler/'=>'svc', 'iletisim/'=>'contact');
  for my $sub (sort keys %P){
   my $up = $sub ? '../' : '';
   my $url="$BASE/$b->{slug}/$v->{dir}/$sub";
   my $kind=$P{$sub};
   my @ph = @{$b->{photos}}; @ph=(@ph[1..$#ph],$ph[0]) if $vi==1;
   my $pal=$v->{pal}; my $css=join ';',map {"--$_:$pal->{$_}"} sort keys %$pal;
   my $tel=$b->{tel}; my $telh=$b->{telh}; my $wa=$tel; $wa=~s/\D//g;
   my $maps="https://www.google.com/maps/search/?api=1&amp;query=".do{my $q="$b->{name} Kütahya";$q=~s/ /+/g;$q};
   my ($title,$desc,$main,@ld);
   my $menu=sub{my $cur=shift; my @m=(['','Ana Sayfa'],['hizmetler/',$b->{svcLabel}],['iletisim/','Hakkımızda & İletişim']);
     join "\n      ",map{my($p,$t)=@$_; my $h=$up.($p eq ''?'./':$p); $h='./' if $p eq $sub; my $c=$p eq $sub?' aria-current="page"':''; qq{<a href="$h"$c>}.esc($t).'</a>'} @m};
   my $org={'@type'=>$b->{type},'@id'=>"$BASE/$b->{slug}/$v->{dir}/#biz",name=>$b->{name},description=>$b->{desc},telephone=>$tel,url=>"$BASE/$b->{slug}/$v->{dir}/",image=>"https://images.unsplash.com/photo-$ph[0]?w=1200&q=70",
     address=>{'@type'=>'PostalAddress',streetAddress=>$b->{addr},addressLocality=>'Merkez',addressRegion=>'Kütahya',addressCountry=>'TR'},areaServed=>{'@type'=>'City',name=>'Kütahya'},
     ($b->{knows}?(knowsAbout=>$b->{knows}):()), ($b->{extra}?%{$b->{extra}}:())};
   my $crumb=sub{my $n=shift;{'@type'=>'BreadcrumbList',itemListElement=>[{'@type'=>'ListItem',position=>1,name=>'Ana Sayfa',item=>"$BASE/$b->{slug}/$v->{dir}/"},{'@type'=>'ListItem',position=>2,name=>$n,item=>$url}]}};
   my $faqld={'@type'=>'FAQPage',mainEntity=>[map{{'@type'=>'Question',name=>$_->[0],acceptedAnswer=>{'@type'=>'Answer',text=>$_->[1]}}}@{$b->{faq}}]};
   my $cards=join "\n        ",
     qq{<a class="ccard fx-spot reveal" href="tel:$telh"><small>Telefon</small><strong>$b->{telTxt}</strong><span>}.esc($b->{telNote}).qq{</span><span class="go">Ara →</span></a>},
     qq{<a class="ccard fx-spot reveal" href="https://wa.me/$wa"><small>WhatsApp</small><strong>Mesaj gönderin</strong><span>}.esc($b->{waNote}).qq{</span><span class="go">Yaz →</span></a>},
     qq{<a class="ccard fx-spot reveal" href="$maps"><small>Adres</small><strong>}.esc($b->{addrShort}).qq{</strong><span>}.esc($b->{addr}).qq{, Kütahya</span><span class="go">Yol tarifi →</span></a>};
   my $faqhtml=join "\n        ",map{qq{<details class="reveal"><summary>}.esc($_->[0]).qq{</summary><p>}.esc($_->[1]).qq{</p></details>}}@{$b->{faq}};
   my $i=0;
   if($kind eq 'index'){
     $title=$b->{title}; $desc=$b->{desc}." Tel: $b->{telTxt}.";
     my @h1=@{$b->{h1}};
     my $facts=join '',map{qq{<li><b>}.esc($_->[0]).qq{</b><span>}.esc($_->[1]).qq{</span></li>}}@{$b->{facts}};
     my $svcs=join "\n        ",map{$i++;my $n=$L eq 'a'?(qw(i. ii. iii. iv. v. vi.))[$i-1]:sprintf('%02d',$i);qq{<a class="svc fx-spot reveal" href="hizmetler/#s$i"><span class="n">$n</span><h3>}.esc($_->[0]).qq{</h3><p>}.esc($_->[1]).qq{</p>$ARR</a>}}@{$b->{svcs}};
     my $marq=join '',map{'<span>'.esc($_->[0]).'</span>'}(@{$b->{svcs}},@{$b->{svcs}});
     my $steps=join "\n        ",map{my $k=sprintf('%02d',++$i-6);qq{<div class="step reveal"><b>$k</b><h3>}.esc($_->[0]).qq{</h3><p>}.esc($_->[1]).qq{</p></div>}}@{$b->{steps}};
     my $ticks=join '',map{'<li>'.esc($_).'</li>'}@{$b->{ticks}};
     $main=<<"H";
  <section class="hero">
    <div class="wrap hero-in">
      <div class="hero-txt">
        <span class="kicker">@{[esc $b->{kicker}]}</span>
        <h1><span class="l"><span>@{[esc $h1[0]]}</span></span><span class="l"><span><em>@{[esc $h1[1]]}</em></span></span><span class="l"><span>@{[esc $h1[2]]}</span></span></h1>
        <p class="lead">@{[esc $b->{lead}]}</p>
        <div class="acts"><a class="btn" data-magnet href="tel:$telh">$b->{telTxt} $ARR</a><a class="btn ghost" data-magnet href="hizmetler/">@{[esc $b->{svcLabel}]}</a></div>
        <ul class="facts">$facts</ul>
      </div>
      <figure class="hero-img fx-img"><img src="@{[img($ph[0],1600)]}" alt="@{[esc $b->{alts}{$ph[0]}]}" width="1200" height="1500" fetchpriority="high"></figure>
    </div>
  </section>
  <div class="marq" aria-hidden="true"><div class="track">$marq</div></div>

  <section class="sec" id="hizmetler">
    <div class="wrap">
      <div class="head reveal"><div><span class="tag">@{[esc $b->{svcLabel}]}</span><h2 data-split>@{[$b->{svcH2}]}</h2></div><p>@{[esc $b->{svcP}]}</p></div>
      <div class="svcs">
        $svcs
        <a class="svc-cta reveal" href="tel:$telh"><span>@{[esc $b->{ctaLine}]}</span>$ARR</a>
      </div>
    </div>
  </section>

  <figure class="band" role="img" aria-label="@{[esc $b->{alts}{$ph[1]}]}"><img data-parallax=".12" src="@{[img($ph[1],1800)]}" alt="" loading="lazy"><figcaption><div class="wrap">@{[esc $b->{quote}]}</div></figcaption></figure>

  <section class="sec alt" id="surec">
    <div class="wrap">
      <div class="head reveal"><div><span class="tag">Süreç</span><h2 data-split>@{[$b->{stepsH2}]}</h2></div></div>
      <div class="steps">
        $steps
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap about-in">
      <div class="about-img fx-img reveal"><img src="@{[img($ph[2],1100)]}" alt="@{[esc $b->{alts}{$ph[2]}]}" width="1000" height="1250" loading="lazy"></div>
      <div class="about-txt reveal"><span class="tag">Hakkımızda</span><h2 data-split>@{[$b->{aboutH2}]}</h2><p>@{[esc $b->{about}]}</p><ul class="ticks">$ticks</ul><a class="link" href="iletisim/">Bizi tanıyın $ARR</a></div>
    </div>
  </section>

  <section class="sec" id="iletisim" style="padding-top:0">
    <div class="wrap">
      <div class="head reveal"><div><span class="tag">İletişim</span><h2 data-split>@{[$b->{contactH2}]}</h2></div></div>
      <div class="cards">
        $cards
      </div>
    </div>
  </section>
H
     @ld=($org);
   } elsif($kind eq 'svc'){
     $title="$b->{svcLabel} | $b->{short} · Kütahya"; $desc=$b->{svcDesc};
     my $det=join "\n      ",map{$i++;my $ul=join '',map{'<li>'.esc($_).'</li>'}@{$_->[3]};qq{<article class="detail reveal" id="s$i"><span class="n">}.sprintf('%02d',$i).qq{</span><div><h2>}.esc($_->[0]).qq{</h2></div><div><p>}.esc($_->[2]).qq{</p><ul>$ul</ul></div></article>}}@{$b->{svcs}};
     $main=<<"H";
  <div class="page-top"><div class="wrap"><span class="kicker">@{[esc $b->{svcLabel}]}</span><h1 data-split>@{[$b->{svcPageH1}]}</h1><p>@{[esc $b->{svcP}]}</p></div></div>
  <section class="sec" style="padding-top:40px"><div class="wrap details">
      $det
  </div></section>
  <section class="sec" id="sss" style="padding-top:0"><div class="wrap">
      <div class="head reveal"><div><span class="tag">Sık sorulan sorular</span><h2 data-split>Aklınızdaki <em>sorular.</em></h2></div></div>
      <div class="faq">
        $faqhtml
      </div>
  </div></section>
H
     @ld=($crumb->($b->{svcLabel}),$faqld);
   } else {
     $title="Hakkımızda & İletişim | $b->{short} · Kütahya"; $desc="$b->{name} hakkında bilgi ve iletişim: $b->{addr}, Kütahya. Tel: $b->{telTxt}.";
     my $ticks=join '',map{'<li>'.esc($_).'</li>'}@{$b->{ticks}};
     my $vals=join "\n        ",map{++$i;qq{<div class="step reveal"><b>}.sprintf('%02d',$i).qq{</b><h3>}.esc($_->[0]).qq{</h3><p>}.esc($_->[1]).qq{</p></div>}}@{$b->{values}};
     $main=<<"H";
  <div class="page-top"><div class="wrap"><span class="kicker">Hakkımızda &amp; İletişim</span><h1 data-split>@{[$b->{aboutPageH1}]}</h1><p>@{[esc $b->{about}]}</p></div></div>
  <section class="sec" style="padding-top:60px">
    <div class="wrap about-in">
      <div class="about-img fx-img reveal"><img src="@{[img($ph[3]//$ph[0],1100)]}" alt="@{[esc $b->{alts}{$ph[3]//$ph[0]}]}" width="1000" height="1250" loading="lazy"></div>
      <div class="about-txt reveal"><span class="tag">Yaklaşımımız</span><h2 data-split>@{[$b->{aboutH2}]}</h2><p>@{[esc $b->{about2}]}</p><ul class="ticks">$ticks</ul></div>
    </div>
  </section>
  <section class="sec alt"><div class="wrap">
      <div class="head reveal"><div><span class="tag">İlkelerimiz</span><h2 data-split>@{[$b->{valuesH2}]}</h2></div></div>
      <div class="steps" style="grid-template-columns:repeat(3,1fr)">
        $vals
      </div>
  </div></section>
  <section class="sec" id="iletisim"><div class="wrap">
      <div class="head reveal"><div><span class="tag">İletişim</span><h2 data-split>@{[$b->{contactH2}]}</h2></div><p>@{[esc $b->{visitNote}]}</p></div>
      <div class="cards">
        $cards
      </div>
  </div></section>
H
     @ld=({'@type'=>'AboutPage',name=>'Hakkımızda & İletişim',url=>$url,about=>{'@id'=>"$BASE/$b->{slug}/$v->{dir}/#biz"}},$crumb->('Hakkımızda & İletişim'));
   }
   my $ld=$J->encode(@ld==1?{'@context'=>'https://schema.org',%{$ld[0]}}:{'@context'=>'https://schema.org','@graph'=>\@ld});
   my $r="../../$up"; my $menu1=$menu->();
   my $ini=$b->{ini};
   my $html=<<"H";
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="$pal->{bg}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://images.unsplash.com; font-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'">
<title>@{[esc $title]}</title>
<meta name="description" content="@{[esc $desc]}">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="$url">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:title" content="@{[esc $title]}">
<meta property="og:description" content="@{[esc $desc]}">
<meta property="og:image" content="https://images.unsplash.com/photo-$ph[0]?w=1200&amp;h=630&amp;q=70&amp;auto=format&amp;fit=crop">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="$r../assets/fonts/$v->{font}.css">
<link rel="stylesheet" href="${r}_kit/base.css">
<link rel="stylesheet" href="${r}_kit/$L.css">
<link rel="stylesheet" href="${r}fx.css">
<style>:root{$css;--h:"$v->{h}";--b:"$v->{b}"}</style>
<script type="application/ld+json">
$ld</script>
</head>
<body class="L-$L">
<div class="demo">Rotaweb tarafından <b>@{[esc $b->{name}]}</b> için hazırlanmış tanıtım taslağıdır · <a href="https://rotawebstudio.com/">rotawebstudio.com</a></div>
<header class="nav">
  <div class="wrap">
    <a class="brand" href="${up}./" aria-label="@{[esc $b->{short}]} ana sayfa">@{[mono($L,$ini)]}<span><span class="bn">@{[esc $b->{short}]}</span><small>@{[esc $b->{sub}]}</small></span></a>
    <nav class="menu" aria-label="Ana menü">
      $menu1
    </nav>
    <a class="btn nav-cta" data-magnet href="tel:$telh">@{[esc $b->{cta}]} $ARR</a>
  </div>
</header>
<main>
$main</main>
<footer>
  <div class="wrap">
    <div class="f-cta reveal"><h2 data-split>@{[$b->{footH2}]}</h2><a class="btn" data-magnet href="tel:$telh">$b->{telTxt} $ARR</a></div>
    <div class="f-cols">
      <div><h4>Sayfalar</h4><a href="${up}./">Ana Sayfa</a><a href="${up}hizmetler/">@{[esc $b->{svcLabel}]}</a><a href="${up}iletisim/">Hakkımızda &amp; İletişim</a></div>
      <div><h4>İletişim</h4><a href="tel:$telh">$b->{telTxt}</a><a href="https://wa.me/$wa">WhatsApp</a></div>
      <div><h4>Adres</h4><p>@{[esc $b->{addr}]}<br>Merkez / Kütahya</p><a href="$maps">Yol tarifi →</a></div>
    </div>
    <div class="giant" aria-hidden="true">@{[esc $b->{giant}//$b->{short}]}</div>
    <div class="f-bot"><span>© 2026 @{[esc $b->{name}]}</span><span>@{[esc $b->{legal}]}</span></div>
  </div>
</footer>
<a class="btn fab" href="tel:$telh">@{[esc $b->{cta}]} $ARR</a>
<script src="${r}reveal.js"></script>
<script src="${r}fx.js"></script>
</body>
</html>
H
   my $out="$dir/$sub"; make_path($out);
   open my $fh,'>:encoding(UTF-8)',"${out}index.html" or die $!; print $fh $html; close $fh;
  }
  print "ok $b->{slug}/$v->{dir}\n";
 }
}
